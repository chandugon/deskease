require('dotenv').config();
const connectDB = require('./config/db');
const mongoose = require('mongoose');
const Ticket = require('./models/Ticket');

async function seed() {
  await connectDB();
  await Ticket.deleteMany({});
  await Ticket.insertMany([
    { title: 'Laptop battery drains quickly', description: 'The laptop battery drops from full to empty in about one hour during normal office work.', category: 'Hardware', priority: 'High', status: 'Open', requester: 'Aarav' },
    { title: 'Cannot access project repository', description: 'Git repository access is denied even after signing in with my company account.', category: 'Account Access', priority: 'Medium', status: 'In Progress', requester: 'Mira' },
    { title: 'Install approved design software', description: 'Please help install the approved design application on my workstation.', category: 'Software', priority: 'Low', status: 'Resolved', requester: 'Kabir' }
  ]);
  console.log('Sample tickets inserted');
  await mongoose.disconnect();
}
seed().catch(async error => { console.error(error); await mongoose.disconnect(); process.exit(1); });
