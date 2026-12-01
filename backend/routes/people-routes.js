import { Router } from 'express';
import { ObjectId } from 'mongodb';
import { createPeopleController } from '../controllers/people-controller.js';
import { validate } from '../../shared/validation.js';

export function createPeopleRouter(people) {
  const router = Router();
  const controller = createPeopleController(people);

  router.param('id', (req, res, next, id) => {
    if (!/^[a-f\d]{24}$/i.test(id)) {
      return res.status(400).json({ message: 'Invalid record ID.' });
    }
    req.personId = new ObjectId(id);
    next();
  });

  router.get('/', controller.list);
  router.get('/:id', controller.get);
  router.post('/', validatePerson, controller.create);
  router.put('/:id', validatePerson, controller.update);
  router.delete('/:id', controller.remove);

  return router;
}

function validatePerson(req, res, next) {
  const { data, errors } = validate(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ message: 'Check the highlighted fields.', errors });
  }
  req.personDetails = data;
  next();
}
