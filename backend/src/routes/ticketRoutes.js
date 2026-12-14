const express = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/ticketController');
const router = express.Router();

const createRules = [
  body('title').trim().isLength({ min: 3, max: 100 }).withMessage('Title must contain 3–100 characters'),
  body('description').trim().isLength({ min: 10, max: 1000 }).withMessage('Description must contain 10–1000 characters'),
  body('category').isIn(['Hardware', 'Software', 'Network', 'Account Access', 'Other']).withMessage('Choose a valid category'),
  body('priority').optional().isIn(['Low', 'Medium', 'High']).withMessage('Choose a valid priority'),
  body('status').optional().isIn(['Open', 'In Progress', 'Resolved']).withMessage('Choose a valid status'),
  body('requester').optional().trim().isLength({ max: 80 }).withMessage('Requester must be 80 characters or fewer')
];
const updateRules = [
  body('title').optional().trim().isLength({ min: 3, max: 100 }).withMessage('Title must contain 3–100 characters'),
  body('description').optional().trim().isLength({ min: 10, max: 1000 }).withMessage('Description must contain 10–1000 characters'),
  body('category').optional().isIn(['Hardware', 'Software', 'Network', 'Account Access', 'Other']).withMessage('Choose a valid category'),
  body('priority').optional().isIn(['Low', 'Medium', 'High']).withMessage('Choose a valid priority'),
  body('status').optional().isIn(['Open', 'In Progress', 'Resolved']).withMessage('Choose a valid status'),
  body('requester').optional().trim().isLength({ max: 80 }).withMessage('Requester must be 80 characters or fewer')
];

router.get('/stats', controller.getStats);
router.route('/').get(controller.getTickets).post(createRules, controller.createTicket);
router.route('/:id').get(controller.getTicket).put(updateRules, controller.updateTicket).delete(controller.deleteTicket);
module.exports = router;
