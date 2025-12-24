const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const auth = require('./middlewares/auth');
const authRoutes = require('./routes/authRoutes');
const jwt = require("jsonwebtoken");
const errorHandler = require('./middlewares/errorHandler');
const taskRoutes = require('./routes/taskRoutes'); // Import des routes pour les tâches 


const app = express();
const port = 5000;

// Middleware to parse JSON
app.use(express.json());

const uri = "mongodb://localhost:27017/taskme";

app.use('/api/tasks', auth ,taskRoutes);
app.use(errorHandler); // Utilisation du middleware de gestion des erreurs

app.use('/api', authRoutes)
app.use(errorHandler); // Utilisation du middleware de gestion des erreurs


mongoose
  .connect(uri)
  .then(() => {
    console.log("✅ Successfully connected to MongoDB!");
    app.listen(port, () => {
      console.log(`🚀 Server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  });
