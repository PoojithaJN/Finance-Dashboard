const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const userController = require("../controllers/userController"); // 🔥 ADD THIS

// Login
router.post("/login", authController.login);

//Register (Signup)
router.post("/register", userController.createUser);

module.exports = router;
