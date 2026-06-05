const { createServer } = require('https');
const { createServer: createHttpServer } = require('http');
const { parse } = require('url');
const next = require('next');
const fs = require('fs');
const path = require('path');

const dev = process.env.NODE_ENV !== 'production';
const hostname = '0.0.0.0';
const port = process.env.PORT || 3000;
const httpPort = process.env.HTTP_PORT || 3001;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

const httpsOptions = {
  pfx: fs.readFileSync(path.join(__dirname, 'certs', 'localhost.pfx')),
  passphrase: 'webxr360',
};

app.prepare().then(() => {
  // HTTPS server (main)
  createServer(httpsOptions, (req, res) => {
    res.setHeader('Permissions-Policy', 'xr-spatial-tracking=(self)');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
    // CORS for video textures on WebGL
    res.setHeader('Access-Control-Allow-Origin', '*');
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  }).listen(port, hostname, (err) => {
    if (err) throw err;
    console.log(`> HTTPS:      https://192.168.1.56:${port}`);
    console.log(`> HTTPS:      https://localhost:${port}`);
  });

  // HTTP → HTTPS redirect
  createHttpServer((req, res) => {
    const host = req.headers.host?.replace(`:${httpPort}`, `:${port}`) || `192.168.1.56:${port}`;
    res.writeHead(301, { Location: `https://${host}${req.url}` });
    res.end();
  }).listen(httpPort, hostname, () => {
    console.log(`> HTTP:       http://localhost:${httpPort} → redirect`);
  });

  console.log(`\n> Quest 3: https://192.168.1.56:${port}\n`);
});