const express = require('express');
const client = require('prom-client');

const app = express();
const register = new client.Registry();

// Default metrics (CPU, memory, event loop lag κλπ.)
client.collectDefaultMetrics({ register });

// Custom counter metric
const httpRequests = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
});
register.registerMetric(httpRequests);

app.get('/', (req, res) => {
  httpRequests.inc();
  res.send('Hello from Node.js app with metrics!');
});

// Expose /metrics
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.listen(4000, () => {
  console.log('Server running on http://localhost:4000');
});
