const mongoose = require('mongoose');
const { PRIORITIES, STATUSES } = require('../utils/validation');

const issueSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 1000 },
  priority: { type: String, enum: PRIORITIES, default: 'Medium' },
  status: { type: String, enum: STATUSES, default: 'Open' }
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model('Issue', issueSchema);
