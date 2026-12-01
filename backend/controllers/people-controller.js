export function createPeopleController(people) {
  return {
    async list(_req, res) {
      res.json(await people.list());
    },

    async get(req, res) {
      const person = await people.findById(req.personId);
      if (!person) return personNotFound(res);
      res.json(person);
    },

    async create(req, res) {
      const person = await people.create(req.personDetails);
      res.location(req.baseUrl + '/' + person._id).status(201).json(person);
    },

    async update(req, res) {
      const person = await people.update(req.personId, req.personDetails);
      if (!person) return personNotFound(res);
      res.json(person);
    },

    async remove(req, res) {
      const removed = await people.remove(req.personId);
      if (!removed) return personNotFound(res);
      res.sendStatus(204);
    },
  };
}

function personNotFound(res) {
  return res.status(404).json({ message: 'Record not found.' });
}
