const { ObjectId } = require('mongodb');

function createPersonModel(collection) {
  return {
    ensureIndexes() {
      return collection.createIndex({ email: 1 }, { unique: true });
    },

    list() {
      return collection.find().sort({ createdAt: -1, _id: -1 }).toArray();
    },

    findById(id) {
      return collection.findOne({ _id: new ObjectId(id) });
    },

    async create(details) {
      const person = { ...details, createdAt: new Date() };
      const { insertedId } = await collection.insertOne(person);
      return { ...person, _id: insertedId };
    },

    update(id, details) {
      return collection.findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: details },
        { returnDocument: 'after' }
      );
    },

    async remove(id) {
      const { deletedCount } = await collection.deleteOne({ _id: new ObjectId(id) });
      return deletedCount > 0;
    },
  };
}

module.exports = { createPersonModel };
