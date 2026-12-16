const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const port = Number(process.env.PORT || 8765);
const host = '127.0.0.1';
const page = path.join(__dirname, 'index.html');

const server = http.createServer(async (request, response) => {
  const route = request.url.split('?')[0];
  if (route !== '/' && route !== '/index.html') {
    response.writeHead(404).end();
    return;
  }
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  try {
    const html = await fs.readFile(page);
    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': html.length,
      'Cache-Control': 'no-cache'
    });
    response.end(html);
  } catch (error) {
    console.error(error.message);
    response.writeHead(500).end('Cannot load index.html');
  }
});

server.on('error', error => {
  console.error(error.message);
  process.exitCode = 1;
});
server.listen(port, host, () => {
  console.log('Noel — http://' + host + ':' + server.address().port);
});
