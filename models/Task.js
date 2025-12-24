const mongoose = require("mongoose");
const { Schema } = mongoose;
const taskSchema = new Schema({
  taskName: { type: String, required: true },
  description: { type: String },
  dueDate: { type: Date, required: true },
  remuneration: { type: String, default: "0" },
  vehicle: { type: String, default: "non" },
  mode: { type: String, default: "manuel" },
  taskStatus: { type: String, default: "ouverte" },
});
const Task = mongoose.model("Task", taskSchema);
module.exports = Task;
