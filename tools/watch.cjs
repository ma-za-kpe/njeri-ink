// Serve only the static workshop, with seeking for MP4 playback. Bind to this machine only.
const http = require('node:http'),
  fs = require('node:fs'),
  path = require('node:path');
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mp4': 'video/mp4',
  '.vtt': 'text/vtt',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
};
const root = fs.realpathSync(path.join(__dirname, '../docs'));
const server = http.createServer((req, res) => {
  const fail = (n) => {
    res.writeHead(n);
    res.end();
  };
  if (!['GET', 'HEAD'].includes(req.method)) return fail(405);
  const url = req.url.split('?')[0];
  if (!/^\/(?:[\w-]+\/)*[\w.-]*$/.test(url)) return fail(404);
  let file;
  try {
    file = fs.realpathSync(path.join(root, url === '/' ? 'index.html' : url));
  } catch {
    return fail(404);
  }
  const type = types[path.extname(file)];
  if (!type || !file.startsWith(root + path.sep) || !fs.statSync(file).isFile()) return fail(404);
  const size = fs.statSync(file).size;
  const range = req.headers.range,
    match = range?.match(/^bytes=(\d+)-(\d*)$/);
  if (range && !match) return fail(416);
  const start = Number(match?.[1] || 0),
    end = Math.min(size - 1, match?.[2] ? Number(match[2]) : size - 1);
  if (end < start || start >= size) return fail(416);
  res.writeHead(match ? 206 : 200, {
    'Content-Type': type,
    'Content-Length': end - start + 1,
    'Accept-Ranges': 'bytes',
    'X-Content-Type-Options': 'nosniff',
    ...(match ? { 'Content-Range': 'bytes ' + start + '-' + end + '/' + size } : {}),
  });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file, { start, end })
    .on('error', () => res.destroy())
    .pipe(res);
});
server.listen(0, '127.0.0.1', () => console.log('http://127.0.0.1:' + server.address().port + '/'));
