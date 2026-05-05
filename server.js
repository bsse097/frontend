const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');
const app = express();
const PORT = 8080;

app.use('/api', createProxyMiddleware({
  target: 'http://localhost:3000',
  changeOrigin: true,
}));

app.use(express.static(path.join(__dirname)));

app.listen(PORT, () => {
  console.log(`Frontend running on http://localhost:${PORT}`);
});