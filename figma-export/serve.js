// Serves screenshots as base64 JSON for the Figma plugin to consume.
// Run: node serve.js  (starts on http://localhost:3334)

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const SCREENSHOTS_DIR = path.join(__dirname, 'screenshots');
const PORT = 3334;

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  next();
});

// List all available screenshots
app.get('/list', (req, res) => {
  const files = fs.readdirSync(SCREENSHOTS_DIR)
    .filter(f => f.endsWith('.png'))
    .map(f => f.replace('.png', '.html'));
  res.json(files);
});

// Return a single screenshot as base64
app.get('/screenshot/:name', (req, res) => {
  const name = path.basename(req.params.name).replace('.html', '.png');
  const filePath = path.join(SCREENSHOTS_DIR, name);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Not found' });
  }
  const data = fs.readFileSync(filePath);
  res.setHeader('Content-Type', 'image/png');
  res.send(data);
});

app.listen(PORT, () => {
  const count = fs.readdirSync(SCREENSHOTS_DIR).filter(f => f.endsWith('.png')).length;
  console.log(`Screenshot server running at http://localhost:${PORT}`);
  console.log(`${count} screenshots ready to serve`);
  console.log(`\nLoad the Figma plugin from:  ${path.join(__dirname, 'plugin', 'manifest.json')}`);
});
