// Models_Task.js - Database schema/model for tasks
const mongoose = require('mongoose');

// Define the structure of a task in the database
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'], // Validation: title must be provided
    trim: true, // Remove extra spaces
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  status: {
    type: String,
    required: [true, 'Status is required'],
    enum: ['Pending', 'Completed'], // Only allow these two values
    default: 'Pending'
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt fields
});

// Create and export the Task model
const Task = mongoose.model('Task', taskSchema);
module.exports = Task;