const { MongoClient } = require('mongodb');

function createDatabaseClient() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
  return new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
}

function getPeopleCollection(client) {
  const database = client.db(process.env.MONGODB_DB || 'school_directory');
  return database.collection('people');
}

module.exports = { createDatabaseClient, getPeopleCollection };
