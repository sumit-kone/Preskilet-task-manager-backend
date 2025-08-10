// Routes_Tasks.js - API routes for task operations
const express = require('express');
const Task = require('./Model_Task');
const router = express.Router();

// GET /api/tasks - Get all tasks
router.get('/', async (req, res) => {
  try {
    // Find all tasks in the database, sorted by creation date (newest first)
    const tasks = await Task.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      data: tasks,
      message: 'Tasks retrieved successfully'
    });
  } catch (error) {
    console.error('Error getting tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving tasks',
      error: error.message
    });
  }
});

// POST /api/tasks - Create a new task
router.post('/', async (req, res) => {
  try {
    // Extract data from request body
    const { title, description, status } = req.body;
    
    // Input validation
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required'
      });
    }
    
    if (status && !['Pending', 'Completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be either Pending or Completed'
      });
    }
    
    // Create new task
    const newTask = new Task({
      title: title.trim(),
      description: description.trim(),
      status: status || 'Pending'
    });
    
    // Save to database
    const savedTask = await newTask.save();
    
    res.status(201).json({
      success: true,
      data: savedTask,
      message: 'Task created successfully'
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating task',
      error: error.message
    });
  }
});

// PUT /api/tasks/:id - Update a task
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;
    
    // Check if task exists
    const existingTask = await Task.findById(id);
    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    // Input validation
    if (title && title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Title cannot be empty'
      });
    }
    
    if (description && description.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Description cannot be empty'
      });
    }
    
    if (status && !['Pending', 'Completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be either Pending or Completed'
      });
    }
    
    // Update task with new data
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      {
        ...(title && { title: title.trim() }),
        ...(description && { description: description.trim() }),
        ...(status && { status })
      },
      { new: true, runValidators: true } // Return updated document and run validations
    );
    
    res.status(200).json({
      success: true,
      data: updatedTask,
      message: 'Task updated successfully'
    });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating task',
      error: error.message
    });
  }
});

// DELETE /api/tasks/:id - Delete a task
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if task exists and delete it
    const deletedTask = await Task.findByIdAndDelete(id);
    
    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: deletedTask,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting task',
      error: error.message
    });
  }
});

module.exports = router;