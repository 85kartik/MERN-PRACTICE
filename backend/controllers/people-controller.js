export async function listPeople(req, res) {
  const people = await req.app.locals.people.list();
  res.json(people);
}

export async function getPerson(req, res) {
  const person = await req.app.locals.people.findById(req.params.id);
  if (!person) return personNotFound(res);
  res.json(person);
}

export async function addPerson(req, res) {
  const person = await req.app.locals.people.create(req.body);
  res.location(req.baseUrl + '/' + person._id);
  res.status(201).json(person);
}

export async function updatePerson(req, res) {
  const person = await req.app.locals.people.update(req.params.id, req.body);
  if (!person) return personNotFound(res);
  res.json(person);
}

export async function deletePerson(req, res) {
  const deleted = await req.app.locals.people.remove(req.params.id);
  if (!deleted) return personNotFound(res);
  res.status(204).end();
}

function personNotFound(res) {
  return res.status(404).json({ message: 'Record not found.' });
}
