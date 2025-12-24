const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Inscription de l'utilisateur
router.post("/register", async (req, res, next) => {
  const { username, password } = req.body;
  try {
    let user = await User.findOne({ username });
    if (user) {
      const error = new Error("User already exists");
        error.statusCode = 400;
        return next(error);
    }
    user = new User({ username, password });
    console.log(user);
    await user.save();
    // Générer un token JWT
    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.status(201).json({ success: true, token });
  } catch (error) {
    next(error);
  }
});

// Connexion de l'utilisateur
router.post("/login", async (req, res, next) => {
  const { username, password } = req.body;
  try {
    let user = await User.findOne({ username });
    if (!user) {
      const error = new Error("Invalid credentials");
      error.statusCode = 400;
      return next(error);
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        const error = new Error("Invalid credentials"); 
        error.statusCode = 400;
        return next(error);
    }
    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    res.json({ success: true, token });
  } catch (error) {
    next(error);
  }
});

// Info user connecté
router.use("/me", async (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    const error = new Error("No token, authorization denied");
    error.statusCode = 401;
    return next(error);
  }
  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return res.status(200).json({ success: true, user: { id: decoded.id } });
  } catch (error) {
    const err = new Error("Token is not valid");
    err.statusCode = 401;
    return next(err);
  }
});



module.exports = router;
