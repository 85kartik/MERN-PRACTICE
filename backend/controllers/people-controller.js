const Person = require('../models/person');

const listPeople = async (_req, res) => {
  const people = await Person.find().sort({ createdAt: -1, _id: -1 }).lean();
  return res.json(people);
};

const getPerson = async (req, res) => {
  const person = await Person.findById(req.params.id).lean();
  if (!person) {
    return personNotFound(res);
  }
  return res.json(person);
};

const addPerson = async (req, res) => {
  const person = await Person.create(req.body);
  res.location(req.baseUrl + '/' + person._id);
  return res.status(201).json(person);
};

const updatePerson = async (req, res) => {
  const person = await Person.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  }).lean();
  if (!person) {
    return personNotFound(res);
  }
  return res.json(person);
};

const deletePerson = async (req, res) => {
  const deleted = await Person.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return personNotFound(res);
  }
  return res.status(204).end();
};

function personNotFound(res) {
  return res.status(404).json({ message: 'Record not found.' });
}

module.exports = {
  listPeople,
  getPerson,
  addPerson,
  updatePerson,
  deletePerson,
};
