const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8'],
};

http.createServer((request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const file = files[pathname];
  if (!file || !['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(404).end('Niet gevonden');
    return;
  }
  fs.readFile(path.join(__dirname, file[0]), (error, data) => {
    if (error) {
      response.writeHead(500).end('Bestand niet beschikbaar');
      return;
    }
    response.writeHead(200, { 'Content-Type': file[1] });
    response.end(request.method === 'HEAD' ? undefined : data);
  });
}).listen(5174, '127.0.0.1', () => console.log('http://localhost:5174'));
