/**
 * Utility to load markdown content dynamically based on slug
 */

/**
 * Replaces {PLACEHOLDER} tokens using JSON data first, then VITE_ env vars.
 */
export function interpolate(
  content: string,
  data: Record<string, unknown> = {}
): string {
  return content.replace(/\{([A-Z0-9_]+)\}/g, (match, key) => {
    if (key in data) return String(data[key]);
    const value = import.meta.env[`VITE_${key}`];
    return value !== undefined ? String(value) : match;
  });
}

const HTML_COMMENT = /<!--[\s\S]*?-->/g;

/** Removes inline Markdown formatting, leaving plain text. */
function stripMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1') // images
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // links
    .replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1') // reference links
    .replace(/<(https?:\/\/[^>]+)>/g, '$1') // autolinks
    .replace(/<\/?[a-zA-Z][^>]*>/g, '') // inline HTML
    .replace(/`([^`]+)`/g, '$1') // inline code
    .replace(/(\*\*|__)(\S(?:.*?\S)?)\1/g, '$2') // bold
    .replace(/(^|[^\w*])([*_])(\S(?:.*?\S)?)\2(?=[^\w*]|$)/g, '$1$3') // italic
    .replace(/~~(.+?)~~/g, '$1') // strikethrough
    .replace(/\\([\\`*_{}[\]()#+\-.!|~<>])/g, '$1') // escapes
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Returns the first paragraph after the `# Title`, as plain text. Skips
 * blockquotes, tables, lists, code, rules and HTML comments, and stops at the
 * next heading so it never picks text from deeper in the page.
 */
function extractDescription(content: string): string | undefined {
  const lines = content.replace(HTML_COMMENT, '').split('\n');
  const titleIndex = lines.findIndex(line => /^#[ \t]+\S/.test(line));
  const blocks = lines
    .slice(titleIndex + 1)
    .join('\n')
    .split(/\n[ \t]*\n/)
    .map(block => block.trim())
    .filter(Boolean);

  for (const block of blocks) {
    if (/^#{1,6}(\s|$)/.test(block)) return undefined;
    const isOtherBlock =
      /^(>|\||<|```|~~~|[-*+][ \t]|\d+[.)][ \t]|([-*_][ \t]*){3,}$)/.test(
        block
      );
    if (!isOtherBlock) return stripMarkdown(block) || undefined;
  }
  return undefined;
}

export interface MarkdownContent {
  content: string;
  title?: string;
  description?: string;
  data?: Record<string, unknown>;
}

/**
 * Loads markdown content from the appropriate content directory.
 * Also attempts to load a companion JSON file (same slug) for template
 * variable substitution and structured data.
 * @param documentSlug - The document slug (filename without .md extension)
 * @param categorySlug - The category slug (parent directory)
 * @param categoryType - Whether this is a 'service' or 'government' document
 */
export async function loadMarkdownContent(
  documentSlug: string,
  categorySlug: string,
  categoryType: 'service' | 'government'
): Promise<MarkdownContent> {
  try {
    const dir = categoryType === 'government' ? 'government' : 'services';

    // Try to load companion JSON for template data
    let data: Record<string, unknown> = {};
    try {
      const jsonModule = await import(
        `../../content/${dir}/${categorySlug}/${documentSlug}.json`
      );
      data = jsonModule.default;
    } catch {
      // No companion JSON — that's fine
    }

    const module = await import(
      `../../content/${dir}/${categorySlug}/${documentSlug}.md?raw`
    );
    // Normalize CRLF so line-based parsing works on Windows checkouts.
    const content = interpolate(module.default, data).replace(/\r\n?/g, '\n');

    const titleMatch = content
      .replace(HTML_COMMENT, '')
      .match(/^#[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/m);
    const title = titleMatch ? titleMatch[1] : undefined;

    const description = extractDescription(content);

    return { content, title, description, data };
  } catch (error) {
    console.error(
      `Failed to load markdown content for document: ${documentSlug}`,
      error
    );
    throw new Error(`Document not found: ${documentSlug}`, { cause: error });
  }
}
