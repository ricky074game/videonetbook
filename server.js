const http = require('http');
const fs = require('fs');
const path = require('path');

const files = {
  '/': ['index.html', 'text/html'],
  '/style.css': ['style.css', 'text/css'],
  '/app.js': ['app.js', 'text/javascript'],
};

http.createServer((req, res) => {
  const file = files[req.url];
  if (!file) {
    res.writeHead(404);
    return res.end('Not found');
  }
  res.writeHead(200, { 'Content-Type': file[1] });
  fs.createReadStream(path.join(__dirname, 'public', file[0])).pipe(res);
}).listen(3000, 'localhost', () => console.log('http://localhost:3000'));
