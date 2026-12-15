const http = require('node:http');

const port = Number(process.env.PORT || 3000);
const server = http.createServer((request, response) => {
  if (request.url === '/health') {
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  response.writeHead(200, { 'content-type': 'application/json' });
  response.end(JSON.stringify({ service: 'api-demo', message: 'Central CI is active.' }));
});

server.listen(port, '0.0.0.0', () => {
  console.log(`api-demo listening on ${port}`);
});
