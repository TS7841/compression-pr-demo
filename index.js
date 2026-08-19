const express = require('express');
const compression = require('compression');
const app = express();

// Enable gzip/Brotli-compatible compression in production
// Compression is lightweight and yields large bandwidth and latency wins for text responses
if (process.env.NODE_ENV === 'production') {
  app.use(compression());
}

app.get('/', (req, res) => {
  // Example response that benefits from compression
  const largeText = Array(1000).fill('Hello world! ').join(' ');
  res.set('Content-Type', 'text/plain; charset=utf-8');
  res.send(largeText);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server listening on http://localhost:${port}`));
