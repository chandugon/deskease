const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Ticket title is required'], trim: true, minlength: 3, maxlength: 100 },
  description: { type: String, required: [true, 'Description is required'], trim: true, minlength: 10, maxlength: 1000 },
  category: { type: String, required: true, enum: ['Hardware', 'Software', 'Network', 'Account Access', 'Other'] },
  priority: { type: String, required: true, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  status: { type: String, enum: ['Open', 'In Progress', 'Resolved'], default: 'Open' },
  requester: { type: String, trim: true, maxlength: 80, default: 'Employee' }
}, { timestamps: true });

ticketSchema.index({ title: 'text', description: 'text' });
module.exports = mongoose.model('Ticket', ticketSchema);
