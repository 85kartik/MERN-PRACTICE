const express = require('express');
const path = require('node:path');
const { connectDatabase } = require('./config/database');
const { handleError } = require('./middleware/error-handler');
const mongoose = require('mongoose');
const Person = require('./models/person');
const peopleRouter = require('./routes/people-routes');

const app = express();

app.use(express.json({ limit: '16kb' }));
app.use('/api/people', peopleRouter);
app.use('/api', (_req, res) => res.status(404).json({ message: 'Endpoint not found.' }));

app.get('/vendor/react.js', (_req, res) => {
  res.sendFile(path.join(__dirname, '../node_modules/react/umd/react.production.min.js'));
});
app.get('/vendor/react-dom.js', (_req, res) => {
  res.sendFile(path.join(__dirname, '../node_modules/react-dom/umd/react-dom.production.min.js'));
});
app.get('/validation.js', (_req, res) => {
  res.sendFile(path.join(__dirname, '../shared/validation.js'));
});
app.use(express.static(path.join(__dirname, '../frontend')));
app.use(handleError);

const port = Number(process.env.PORT || 3000);
async function startServer() {
  try {
    await connectDatabase();
    await Person.createIndexes();

    const server = app.listen(port, '127.0.0.1', () => {
      console.log('School Directory at http://127.0.0.1:' + server.address().port);
    });

    server.on('error', async (error) => {
      console.error('Could not start Express (' + error.code + ').');
      await mongoose.disconnect();
      process.exitCode = 1;
    });
  } catch (error) {
    console.error('Could not initialize MongoDB (' + error.name + '). Check that MongoDB is running and MONGODB_URI is correct.');
    await mongoose.disconnect();
    process.exitCode = 1;
  }
}

startServer();
