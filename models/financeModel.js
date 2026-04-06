const db = require("../config/db");

// Create Record
exports.createRecord = (data, callback) => {
  const sql = "INSERT INTO finance_records (amount, type, category, date, notes) VALUES (?, ?, ?, ?, ?)";
  const values = [data.amount, data.type, data.category, data.date, data.notes];
  db.query(sql, values, callback);
};

// Get All Records
exports.getRecords = (callback) => {
  const sql = "SELECT * FROM finance_records";
  db.query(sql, callback);
};
