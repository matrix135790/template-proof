// Builds the site that gets published, into _site: the page's own HTML, CSS and JavaScript are
// minified, the docs are rendered to the .html pages they are linked at, and every other published
// file is copied byte for byte. The repository keeps the readable sources; the deploy workflow
// publishes _site and nothing else.
const fs = require('fs');
const path = require('path');
const { minify } = require('html-minifier-terser');
const { marked } = require('marked');

const root = path.join(__dirname, '..');
const out = path.join(root, '_site');

// Files served as they are, at the path they have in the repository. Missing ones are skipped, so a
// project can add or remove them without touching this list.
const staticFiles = [
  'robots.txt',
  'manifest.webmanifest',
  'favicon.svg',
  'favicon.ico',
  'styles.css',
  'app.js',
  'sw.js',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
];

// Markdown pages, rendered to the .html addresses they are linked at.
const pages = [
  'README.md',
  'GUIDE.md',
  'DEFINITION-OF-DONE.md',
  'RELEASES.md',
  'PRIVACY.md',
  'TERMS.md',
  'CHANGELOG.md',
];

// Directories published whole: images, fonts and anything else a page loads by path.
const dirs = ['assets'];

// Conservative on purpose: the page's text keeps its spacing, inline handlers keep their names
// because terser does not rename top-level functions, and attribute quotes stay because inline
// scripts read attributes as written.
const minifyOptions = {
  collapseWhitespace: 'conservative',
  removeComments: true,
  minifyCSS: true,
  minifyJS: true,
  removeRedundantAttributes: true,
  useShortDoctype: true,
  keepClosingSlash: true,
};

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dst = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dst);
    else fs.copyFileSync(src, dst);
  }
}

// A plain reading page for the docs: the app's own styling stays out of the way.
function page(title, body) {
  return (
    '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' +
    title +
    '</title><link rel="icon" href="favicon.svg" type="image/svg+xml"><style>body{font-family:system-ui,-apple-system,Segoe UI,sans-serif;line-height:1.7;' +
    'max-width:44rem;margin:0 auto;padding:1.25rem;color:#111827;background:#ffffff}' +
    'a{color:#1d4ed8}img{max-width:100%;height:auto}pre{overflow:auto;background:#f3f4f6;' +
    'padding:.75rem;border-radius:.5rem}code{background:#f3f4f6;padding:0 .25rem;border-radius:.25rem}' +
    'table{border-collapse:collapse}th,td{border:1px solid #d1d5db;padding:.35rem .6rem;text-align:left}' +
    '</style></head><body><main>' +
    body +
    '</main></body></html>'
  );
}

function renderPage(file) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  const heading = source.match(/^#\s+(.+)$/m);
  const title = heading ? heading[1].trim() : file.replace(/\.md$/, '');
  const name = file.replace(/\.md$/, '.html');
  // Task-list checkboxes come out of the markdown as disabled inputs with no label. They are a
  // drawing of a checkbox, not a control, so they are hidden from assistive technology.
  const body = marked
    .parse(source)
    .replace(/<input([^>]*type="checkbox"[^>]*)>/g, '<input$1 aria-hidden="true" tabindex="-1">');
  fs.writeFileSync(path.join(out, name), page(title, body));
  return name;
}

async function main() {
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });

  let copied = 0;
  for (const file of staticFiles) {
    const src = path.join(root, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(out, file));
      copied += 1;
    }
  }
  for (const dir of dirs) {
    const src = path.join(root, dir);
    if (fs.existsSync(src)) {
      copyDir(src, path.join(out, dir));
      copied += 1;
    }
  }

  // The .md sources stay reachable as well, at the addresses the repository has them.
  const rendered = [];
  for (const file of pages) {
    const src = path.join(root, file);
    if (!fs.existsSync(src)) continue;
    fs.copyFileSync(src, path.join(out, file));
    rendered.push(renderPage(file));
  }

  const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const minified = await minify(source, minifyOptions);
  fs.writeFileSync(path.join(out, 'index.html'), minified);

  const kb = (n) => (n / 1024).toFixed(1) + ' KB';
  console.log(
    'index.html ' + kb(Buffer.byteLength(source)) + ' -> ' + kb(Buffer.byteLength(minified))
  );
  console.log('copied ' + copied + ' files and folders, rendered ' + rendered.length + ' pages');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
