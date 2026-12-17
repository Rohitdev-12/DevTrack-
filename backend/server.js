require('dotenv').config();
const mongoose = require('mongoose');
const Issue = require('./models/Issue');
const createApp = require('./app');

async function start() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is missing.');
  mongoose.set('bufferCommands', false);
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
  const port = Number(process.env.PORT || 5000);
  const app = createApp(Issue, {
    origin: process.env.CLIENT_ORIGIN || ['http://localhost:5173', 'http://127.0.0.1:5173'],
    isConnected: () => mongoose.connection.readyState === 1
  });
  const server = app.listen(port, '127.0.0.1', () => console.log('DevTrack API: http://localhost:' + port));
  server.on('error', async (error) => {
    console.error('Unable to listen:', error.code || error.name);
    await mongoose.disconnect();
    process.exitCode = 1;
  });
  async function shutdown() {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  }
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}
start().catch(error => {
  console.error('Startup failed. Check .env, MongoDB credentials, network access and port.', error.name);
  process.exitCode = 1;
});
