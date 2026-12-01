const express = require('express');
const {
  listPeople, getPerson, addPerson, updatePerson, deletePerson,
} = require('../controllers/people-controller');

const router = express.Router();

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

async function validateBody(req, res, next) {
  const { validate } = await import('../../shared/validation.js');
  const { data, errors } = validate(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ message: 'Check the highlighted fields.', errors });
  }
  req.body = data;
  next();
}

module.exports = router;
