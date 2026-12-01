import { MongoClient } from 'mongodb';

export function createDatabaseClient() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
  return new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
}

export function getPeopleCollection(client) {
  const database = client.db(process.env.MONGODB_DB || 'school_directory');
  return database.collection('people');
}
