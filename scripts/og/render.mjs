/**
 * Renders the site's images from the HTML files in this folder, using a
 * locally installed Chrome or Edge in headless mode:
 *
 *   public/og-image.png          link preview (1200×630)
 *   public/apple-touch-icon.png  iPhone home screen icon (180×180)
 *   public/icon-192.png, icon-512.png  web app manifest icons
 *   public/favicon.ico           browser tab icon (16, 32, 48 px)
 *
 *   npm run og-image
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(here, '../../public');

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = candidates.find(p => existsSync(p));
if (!browser) {
  console.error('No Chrome or Edge found. Set CHROME_PATH and try again.');
  process.exit(1);
}

/** Screenshots `source` at width×height into `output`. */
const render = (source, output, width, height, transparent = false) => {
  const [file, hash = ''] = source.split('#');
  execFileSync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--virtual-time-budget=5000',
      ...(transparent ? ['--default-background-color=00000000'] : []),
      `--window-size=${width},${height}`,
      `--screenshot=${output}`,
      pathToFileURL(path.join(here, file)).href + (hash && `#${hash}`),
    ],
    { stdio: 'ignore' }
  );
};

/** Packs PNG images into one .ico file (PNG-in-ICO, supported everywhere). */
const writeIco = (pngs, output) => {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  writeFileSync(
    output,
    Buffer.concat([header, ...entries, ...pngs.map(p => p.data)])
  );
};

const out = name => path.join(publicDir, name);

render('og-image.html', out('og-image.png'), 1200, 630);
render('apple-touch-icon.html', out('apple-touch-icon.png'), 180, 180);
for (const size of [192, 512]) {
  render(`favicon.html#${size}`, out(`icon-${size}.png`), size, size, true);
}

const tmp = mkdtempSync(path.join(tmpdir(), 'favicon-'));
const icoSizes = [16, 32, 48];
writeIco(
  icoSizes.map(size => {
    const file = path.join(tmp, `${size}.png`);
    render(`favicon.html#${size}`, file, size, size, true);
    return { size, data: readFileSync(file) };
  }),
  out('favicon.ico')
);

console.log(
  'Wrote public/og-image.png, apple-touch-icon.png, icon-192.png, icon-512.png, favicon.ico'
);
