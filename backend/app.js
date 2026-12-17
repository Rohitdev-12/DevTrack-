const express = require('express');
const cors = require('cors');
const issueRoutes = require('./routes/issueRoutes');
const errorHandler = require('./middleware/errorHandler');

function createApp(Issue, { origin = ['http://localhost:5173', 'http://127.0.0.1:5173'], isConnected = () => true } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors({ origin }));
  app.use(express.json({ limit: '16kb' }));
  app.get('/api/health', (req, res) => {
    const connected = isConnected();
    res.status(connected ? 200 : 503).json({ status: connected ? 'ok' : 'unavailable', database: connected ? 'connected' : 'disconnected' });
  });
  app.use('/api/issues', (req, res, next) => {
    if (!isConnected()) return res.status(503).json({ message: 'Database unavailable. Try again shortly.' });
    next();
  }, issueRoutes(Issue));
  app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));
  app.use(errorHandler);
  return app;
}
module.exports = createApp;
