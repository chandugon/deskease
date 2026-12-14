const { validationResult } = require('express-validator');
const Ticket = require('../models/Ticket');
const asyncHandler = require('../utils/asyncHandler');

function checkValidation(req) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new Error(errors.array().map(item => item.msg).join(', '));
    error.status = 400;
    throw error;
  }
}

const getTickets = asyncHandler(async (req, res) => {
  const { search = '', status, priority, category } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (category) filter.category = category;
  if (search.trim()) filter.$or = [
    { title: { $regex: search.trim(), $options: 'i' } },
    { description: { $regex: search.trim(), $options: 'i' } }
  ];
  const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, count: tickets.length, data: tickets });
});

const getTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) { res.status(404); throw new Error('Ticket not found'); }
  res.json({ success: true, data: ticket });
});

const createTicket = asyncHandler(async (req, res) => {
  checkValidation(req);
  const ticket = await Ticket.create(req.body);
  res.status(201).json({ success: true, message: 'Ticket created successfully', data: ticket });
});

const updateTicket = asyncHandler(async (req, res) => {
  checkValidation(req);
  const allowed = ['title', 'description', 'category', 'priority', 'status', 'requester'];
  const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const ticket = await Ticket.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!ticket) { res.status(404); throw new Error('Ticket not found'); }
  res.json({ success: true, message: 'Ticket updated successfully', data: ticket });
});

const deleteTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findByIdAndDelete(req.params.id);
  if (!ticket) { res.status(404); throw new Error('Ticket not found'); }
  res.json({ success: true, message: 'Ticket deleted successfully' });
});

const getStats = asyncHandler(async (req, res) => {
  const [total, open, inProgress, resolved, highPriority] = await Promise.all([
    Ticket.countDocuments(), Ticket.countDocuments({ status: 'Open' }),
    Ticket.countDocuments({ status: 'In Progress' }), Ticket.countDocuments({ status: 'Resolved' }),
    Ticket.countDocuments({ priority: 'High', status: { $ne: 'Resolved' } })
  ]);
  res.json({ success: true, data: { total, open, inProgress, resolved, highPriority } });
});

module.exports = { getTickets, getTicket, createTicket, updateTicket, deleteTicket, getStats };
