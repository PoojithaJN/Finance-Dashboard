const db = require("../config/db");

// Create User
exports.createUser = (data, callback) => {
  const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
  
  const values = [
    data.name,
    data.email,
    data.password,
    data.role
  ];

  db.query(sql, values, callback);
};

// Get Users
exports.getUsers = (callback) => {
  const sql = "SELECT * FROM users";
  db.query(sql, callback);
};
