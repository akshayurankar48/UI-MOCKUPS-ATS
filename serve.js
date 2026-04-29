const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3333;
const DIR = __dirname;

const mime = {
  '.html': 'text/html',
  '.css':  'text/css',
  '.js':   'text/javascript',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.svg':  'image/svg+xml',
};

http.createServer((req, res) => {
  let filePath = path.join(DIR, req.url === '/' ? '/index.html' : req.url);
  const ext = path.extname(filePath);
  const contentType = mime[ext] || 'text/plain';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found: ' + req.url);
      return;
    }
    res.writeHead(200, {
      'Content-Type': contentType,
      'Access-Control-Allow-Origin': '*',
    });
    res.end(data);
  });
}).listen(PORT, () => {
  console.log(`\n✅  DeUS ATS mockup server running at http://localhost:${PORT}\n`);
  console.log('  Screens available:');
  console.log('  http://localhost:' + PORT + '/             ← Hub (all screens)');
  console.log('  http://localhost:' + PORT + '/01-login.html');
  console.log('  http://localhost:' + PORT + '/02-signup.html');
  console.log('  http://localhost:' + PORT + '/03-forgot-password.html');
  console.log('  http://localhost:' + PORT + '/04-dashboard.html');
  console.log('  http://localhost:' + PORT + '/05-jd-management.html');
  console.log('  http://localhost:' + PORT + '/06-candidate-list.html');
  console.log('  http://localhost:' + PORT + '/07-templates.html');
  console.log('  http://localhost:' + PORT + '/08-template-list.html');
  console.log('  http://localhost:' + PORT + '/09-customers.html');
  console.log('  http://localhost:' + PORT + '/10-partners.html');
  console.log('  http://localhost:' + PORT + '/11-trackers.html');
  console.log('  http://localhost:' + PORT + '/12-master-data.html');
  console.log('  http://localhost:' + PORT + '/13-admin-hub.html');
  console.log('  http://localhost:' + PORT + '/14-user-management.html');
  console.log('  http://localhost:' + PORT + '/15-jd-detail.html');
  console.log('\n  Press Ctrl+C to stop.\n');
});
