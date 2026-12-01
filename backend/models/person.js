const mongoose = require('mongoose');

const personSchema = new mongoose.Schema({
  role: {
    type: String,
    required: true,
    enum: ['student', 'teacher'],
  },
  fullName: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 80,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 254,
    unique: true,
  },
  phone: {
    type: String,
    trim: true,
    maxlength: 25,
    default: '',
  },
  group: {
    type: String,
    required: true,
    trim: true,
    maxlength: 80,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
}, { versionKey: false });

module.exports = mongoose.model('Person', personSchema, 'people');
