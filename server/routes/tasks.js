const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/tasksController');

router.route('/')
    .get(tasksController.getTasks)
    .post(tasksController.createTask);

router.route('/:id')
    .get(tasksController.getTaskById)
    .patch(tasksController.updateTask)
    .delete(tasksController.deleteTask);

module.exports = router;
