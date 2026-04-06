const db = require("../config/db");
const financeModel = require("../models/financeModel");

// Create Record
exports.createRecord = (req, res) => {
  financeModel.createRecord(req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json("Record Created Successfully");
  });
};

// Get All Records
exports.getRecords = (req, res) => {
  financeModel.getRecords((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.deleteRecord = (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM finance_records WHERE id=?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Record deleted successfully" });
  });
};

exports.updateRecord = (req, res) => {
  const id = req.params.id;
  const { amount, type, category, date, notes } = req.body;

  const sql = `
    UPDATE finance_records 
    SET amount=?, type=?, category=?, date=?, notes=?
    WHERE id=?
  `;

  db.query(sql, [amount, type, category, date, notes, id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Record updated successfully" });
  });
};

exports.getRecords = (req, res) => {
  const { type, category } = req.query;

  let sql = "SELECT * FROM finance_records WHERE 1=1";

  if (type) sql += ` AND type='${type}'`;
  if (category) sql += ` AND category='${category}'`;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Dashboard Summary
exports.getDashboardSummary = (req, res) => {
  const summary = {};

  // Total income
  db.query("SELECT SUM(amount) AS totalIncome FROM finance_records WHERE type='income'", (err, result) => {
    if (err) return res.status(500).json(err);
    summary.totalIncome = result[0].totalIncome || 0;

    // Total expenses
    db.query("SELECT SUM(amount) AS totalExpenses FROM finance_records WHERE type='expense'", (err, result) => {
      if (err) return res.status(500).json(err);
      summary.totalExpenses = result[0].totalExpenses || 0;

      // Net balance
      summary.netBalance = summary.totalIncome - summary.totalExpenses;

      // Category-wise totals
      db.query(
        "SELECT category, type, SUM(amount) AS total FROM finance_records GROUP BY category, type",
        (err, result) => {
          if (err) return res.status(500).json(err);
          summary.categoryTotals = result;

          res.json(summary);
        }
      );
    });
  });
};
