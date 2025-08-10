// server.js - Main backend server file
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./Routes_Tasks');

// Create Express application
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allow cross-origin requests from frontend
app.use(express.json()); // Parse JSON request bodies

// MongoDB Atlas Connection
// Replace YOUR_MONGODB_CONNECTION_STRING with your actual MongoDB Atlas connection string
const MONGODB_URI = 'mongodb+srv://sumitkone:preskliettaskmanager25@cluster0.9zffbyo.mongodb.net/Preskilet_Task_Manager?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Connected to MongoDB Atlas');
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
});

// Routes
app.use('/api/tasks', taskRoutes);

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ message: 'Task Manager API is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});