const mongoose = require('mongoose');

function connectDatabase() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
  return mongoose.connect(uri, {
    dbName: process.env.MONGODB_DB || 'school_directory',
    serverSelectionTimeoutMS: 5000,
    autoIndex: false,
  });
}

module.exports = { connectDatabase };
