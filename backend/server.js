import express from 'express';
import { fileURLToPath } from 'node:url';
import { createDatabaseClient, getPeopleCollection } from './config/database.js';
import { handleError } from './middleware/error-handler.js';
import { createPersonModel } from './models/person.js';
import peopleRouter from './routes/people-routes.js';

const app = express();
const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const client = createDatabaseClient();
const people = createPersonModel(getPeopleCollection(client));

app.use(express.json({ limit: '16kb' }));
app.locals.people = people;
app.use('/api/people', peopleRouter);
app.use('/api', (_req, res) => res.status(404).json({ message: 'Endpoint not found.' }));

app.get('/vendor/react.js', (_req, res) => {
  res.sendFile(path('../node_modules/react/umd/react.production.min.js'));
});
app.get('/vendor/react-dom.js', (_req, res) => {
  res.sendFile(path('../node_modules/react-dom/umd/react-dom.production.min.js'));
});
app.get('/validation.js', (_req, res) => {
  res.sendFile(path('../shared/validation.js'));
});
app.use(express.static(path('../frontend')));
app.use(handleError);

const port = Number(process.env.PORT || 3000);
try {
  await client.connect();
  await people.ensureIndexes();

  const server = app.listen(port, '127.0.0.1', () => {
    console.log('School Directory at http://127.0.0.1:' + server.address().port);
  });

  server.on('error', async (error) => {
    console.error('Could not start Express (' + error.code + ').');
    await client.close();
    process.exitCode = 1;
  });
} catch (error) {
  console.error('Could not initialize MongoDB (' + error.name + '). Check that MongoDB is running and MONGODB_URI is correct.');
  await client.close();
  process.exitCode = 1;
}
