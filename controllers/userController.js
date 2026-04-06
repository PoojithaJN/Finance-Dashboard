const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");

// Create User
exports.createUser = async (req, res) => {
  try {
    // Hash password
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    // Prepare user data
    const userData = {
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
      role: req.body.role
    };

    // Call model to save in DB
    userModel.createUser(userData, (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User Created Successfully", userId: result.insertId });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Users
exports.getUsers = (req, res) => {
  userModel.getUsers((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Signup (Public API)
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // ✅ Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ Check if user already exists
    userModel.findByEmail(email, async (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        return res.status(400).json({ message: "User already exists" });
      }

      // ✅ Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // ✅ Default role = VIEWER
      const userData = {
        name,
        email,
        password: hashedPassword,
        role: "VIEWER"
      };

      // ✅ Save user
      userModel.createUser(userData, (err, result) => {
        if (err) return res.status(500).json(err);

        res.status(201).json({
          message: "Signup successful",
          userId: result.insertId
        });
      });
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};