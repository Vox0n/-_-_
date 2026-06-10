const http = require('http');
const port = process.env.PORT || 3000;
const responseText = process.env.RESPONSE || 'PONG';
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(responseText + '\n');
});
server.listen(port, () => {
    console.log(`Сервер работает на порту ${port}`);
});
