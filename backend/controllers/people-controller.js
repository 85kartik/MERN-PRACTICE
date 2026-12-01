const listPeople = async (req, res) => {
  const people = await req.app.locals.people.list();
  return res.json(people);
};

const getPerson = async (req, res) => {
  const person = await req.app.locals.people.findById(req.params.id);
  if (!person) {
    return personNotFound(res);
  }
  return res.json(person);
};

const addPerson = async (req, res) => {
  const person = await req.app.locals.people.create(req.body);
  res.location(req.baseUrl + '/' + person._id);
  return res.status(201).json(person);
};

const updatePerson = async (req, res) => {
  const person = await req.app.locals.people.update(req.params.id, req.body);
  if (!person) {
    return personNotFound(res);
  }
  return res.json(person);
};

const deletePerson = async (req, res) => {
  const deleted = await req.app.locals.people.remove(req.params.id);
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
