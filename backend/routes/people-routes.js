import { Router } from 'express';
import {
  listPeople, getPerson, addPerson, updatePerson, deletePerson,
} from '../controllers/people-controller.js';
import { validate } from '../../shared/validation.js';

const router = Router();

router.get('/', listPeople);
router.get('/:id', validateId, getPerson);
router.post('/', validateBody, addPerson);
router.put('/:id', validateId, validateBody, updatePerson);
router.delete('/:id', validateId, deletePerson);

function validateId(req, res, next) {
  if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
    return res.status(400).json({ message: 'Invalid record ID.' });
  }
  next();
}

function validateBody(req, res, next) {
  const { data, errors } = validate(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ message: 'Check the highlighted fields.', errors });
  }
  req.body = data;
  next();
}

export default router;
