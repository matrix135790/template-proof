// Minimal static server: no dependencies, so `npm test` works on any machine with Node.
// `--root <dir>` serves a directory other than the sources (the built site in _site, for instance)
// and `--port <n>` keeps two servers apart. SERVE_ROOT and PORT do the same, for the test configs.
const http = require('http');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
function option(name, fallback) {
  const i = args.indexOf('--' + name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
}

const dir = option('root', process.env.SERVE_ROOT || '.');
const root = dir === '.' ? __dirname : path.resolve(__dirname, dir);
const port = Number(option('port', process.env.PORT || 4173));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

http
  .createServer((req, res) => {
    const url = decodeURIComponent(String(req.url || '/').split('?')[0]);
    const file = path.join(root, url === '/' ? 'index.html' : url);
    if (!file.startsWith(root)) {
      res.writeHead(403).end('forbidden');
      return;
    }
    fs.readFile(file, (err, buf) => {
      if (err) {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('not found');
        return;
      }
      res.writeHead(200, {
        'content-type': types[path.extname(file)] || 'application/octet-stream',
        'cache-control': 'no-store',
      });
      res.end(buf);
    });
  })
  .listen(port, '127.0.0.1', () => {
    console.log('serving ' + root + ' on http://127.0.0.1:' + port);
  });
