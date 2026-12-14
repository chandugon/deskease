const express = require('express');
const cors = require('cors');
const ticketRoutes = require('./routes/ticketRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.get('/api/health', (req, res) => res.json({ success: true, message: 'DeskEase API is running' }));
app.use('/api/tickets', ticketRoutes);
app.use(notFound);
app.use(errorHandler);
module.exports = app;
