const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const { port, mongoUri } = require('./config');
const api = require('./routes/api');
const seedBooks = require('./seedBooks');

const app = express();
const dist = path.join(__dirname, '..', 'client', 'dist');

app.use(express.json({ limit: '2mb' }));
app.use((req, res, next) => { req.body = req.body || {}; next(); });
app.use('/api', api);
app.use('/api', (req, res) => res.status(404).json({ message: 'Not found' }));
app.use(express.static(dist));
// Every other address is handled by the React app.
app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));

app.use((error, req, res, next) => {
  let status = error.status || 500;
  let message = error.message;
  if (error.name === 'CastError') { status = 404; message = 'Not found'; }
  if (error.name === 'ValidationError') status = 400;
  if (error.code === 11000) { status = 409; message = 'That record already exists'; }
  if (status >= 500) { console.error(error); message = 'Something went wrong'; }
  res.status(status).json({ message });
});

async function start() {
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB');
  await seedBooks();
  app.listen(port, () => console.log(`BookSaw is running at http://localhost:${port}`));
}

start().catch((error) => {
  console.error('Could not start:', error.message);
  process.exit(1);
});
