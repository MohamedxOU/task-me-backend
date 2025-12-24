const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

//Récupérer toutes les tâches
router.get("/", async (req, res, next) => {
  try {
    const tasks = await Task.find();
    res.json({ success: true, data: tasks });
  } catch (error) {
    next(error);
  }
});

// Récupérer une tâche par ID
router.get("/:id", async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      const error = new Error("Task not found");
      error.statusCode = 404;
      return next(error);
    }
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// Créer une nouvelle tâche
router.post("/", async (req, res, next) => {
  try {
    const newTask = new Task(req.body);
    await newTask.save();
    res.status(201).json({ success: true, data: newTask });
  } catch (error) {
    next(error);
  }
});

// Mettre à jour une tâche
router.put("/:id", async (req, res, next) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updatedTask) {
      const error = new Error("Task not found");
        error.statusCode = 404;
        return next(error);
    }
    res.json({ success: true, data: updatedTask });
  } catch (error) {
    next(error);
  }
});



// Supprimer une tâche
router.delete("/:id", async (req, res, next) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) {
      const error = new Error("Task not found");
        error.statusCode = 404;
        return next(error);
    }
    res.json({ success: true, message: "Task deleted" });
  } catch (error) {
    next(error);
  }
});
module.exports = router;
