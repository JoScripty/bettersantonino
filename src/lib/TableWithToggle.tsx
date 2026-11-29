/**
 * Responsive Markdown table: a regular table from 640px (Tailwind `sm`) up,
 * stacked cards below that.
 *
 * A table whose header cells are all empty (the service-page summary tables,
 * written `|   |   |`) is a key/value list: it renders without the empty
 * header row, with the first column as each row's label.
 */

import {
  Children,
  isValidElement,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { type ExtraProps } from 'react-markdown';
import { type TypographyTheme } from './typographyThemes';

interface MarkdownElementProps {
  children?: ReactNode;
  node?: ExtraProps['node'];
}

interface ParsedTable {
  headers: ReactNode[];
  rows: ReactNode[][];
}

const childrenOf = (node: ReactNode): ReactNode =>
  isValidElement<MarkdownElementProps>(node) ? node.props.children : undefined;

/** The HTML tag an element renders, including react-markdown components. */
const tagNameOf = (node: ReactNode): string | undefined => {
  if (!isValidElement<MarkdownElementProps>(node)) return undefined;
  return typeof node.type === 'string' ? node.type : node.props.node?.tagName;
};

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map(child =>
      typeof child === 'string' || typeof child === 'number'
        ? String(child)
        : textOf(childrenOf(child))
    )
    .join('');

const isBlank = (node: ReactNode) => textOf(node).trim() === '';

/** Collects header and body cell contents from the table's children. */
const parseTable = (children: ReactNode): ParsedTable => {
  const headers: ReactNode[] = [];
  const rows: ReactNode[][] = [];

  const cellsOf = (row: ReactNode) =>
    Children.toArray(childrenOf(row))
      .filter(cell => ['th', 'td'].includes(tagNameOf(cell) ?? ''))
      .map(childrenOf);

  const visit = (node: ReactNode, inHead: boolean) => {
    Children.forEach(node, child => {
      const tag = tagNameOf(child);
      if (tag === 'tr') {
        if (inHead) headers.push(...cellsOf(child));
        else rows.push(cellsOf(child));
      } else if (tag === 'thead' || tag === 'tbody' || tag === 'tfoot') {
        visit(childrenOf(child), tag === 'thead');
      }
    });
  };

  visit(children, false);
  return { headers, rows };
};

const cardClass = 'rounded-lg border border-gray-200 bg-white';
const labelClass = 'text-sm font-semibold text-gray-900';
const valueClass =
  'mt-1 min-w-0 text-base text-gray-700 [overflow-wrap:anywhere]';

export const TableWithToggle = ({
  children,
  theme,
  ...props
}: {
  children?: ReactNode;
  theme: TypographyTheme;
} & ExtraProps &
  HTMLAttributes<HTMLTableElement>) => {
  // react-markdown also passes its syntax-tree `node`; keep it off the DOM.
  const tableProps: HTMLAttributes<HTMLTableElement> & ExtraProps = {
    ...props,
  };
  delete tableProps.node;

  const { headers, rows } = parseTable(children);
  const isKeyValue = headers.every(isBlank);
  const tableClass = theme.components.table ?? '';

  if (isKeyValue) {
    if (rows.length === 0) return null;

    // Let long values wrap instead of forcing a sideways scroll.
    const keyValueTableClass = tableClass
      .split(/\s+/)
      .filter(name => name && name !== 'min-w-max')
      .join(' ');

    return (
      <div className="mb-6 overflow-x-auto">
        <table
          {...tableProps}
          className={`${keyValueTableClass} hidden table-fixed sm:table`}
        >
          <tbody className={theme.components.tbody}>
            {rows.map((cells, rowIndex) => (
              <tr key={rowIndex} className={theme.components.tr}>
                <th
                  scope="row"
                  className={`${theme.components.th ?? ''} w-48 bg-gray-50 align-top`}
                >
                  {cells[0]}
                </th>
                {cells.slice(1).map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`${theme.components.td ?? ''} [overflow-wrap:anywhere]`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <dl className={`${cardClass} divide-y divide-gray-200 px-4 sm:hidden`}>
          {rows.map((cells, rowIndex) => (
            <div key={rowIndex} className="py-3">
              <dt className={labelClass}>{cells[0]}</dt>
              {cells.slice(1).map((cell, cellIndex) => (
                <dd key={cellIndex} className={valueClass}>
                  {cell}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    );
  }

  const table = (
    <table
      {...tableProps}
      className={`${tableClass} sticky-table`}
      style={{ '--first-col-width': '12rem' } as CSSProperties}
    >
      {children}
    </table>
  );

  // A header row with no body rows has nothing to stack into cards.
  if (rows.length === 0) {
    return <div className="mb-6 overflow-x-auto">{table}</div>;
  }

  return (
    <div className="mb-6">
      <div className="hidden overflow-x-auto sm:block">{table}</div>

      <ul className="space-y-3 sm:hidden">
        {rows.map((cells, rowIndex) => (
          <li key={rowIndex} className={`${cardClass} p-4`}>
            <dl className="space-y-3">
              {headers.map((header, cellIndex) => (
                <div key={cellIndex}>
                  {!isBlank(header) && <dt className={labelClass}>{header}</dt>}
                  <dd className={valueClass}>{cells[cellIndex]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
};
