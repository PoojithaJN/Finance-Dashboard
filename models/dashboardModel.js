const db = require("../config/db");

// Dashboard Summary
exports.getSummary = (callback) => {
  const sql = `
    SELECT 
      SUM(CASE WHEN type='income' THEN amount ELSE 0 END) as total_income,
      SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as total_expense,
      SUM(CASE WHEN type='income' THEN amount ELSE 0 END) -
      SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as net_balance
    FROM finance_records
  `;

  db.query(sql, callback); 

};
// Category wise totals
exports.getCategorySummary = (callback) => {
  const sql = `
    SELECT category, SUM(amount) as total
    FROM finance_records
    GROUP BY category
  `;

  db.query(sql, callback);
};

// Recent transactions
exports.getRecentRecords = (callback) => {
  const sql = `
    SELECT * 
    FROM finance_records
    ORDER BY created_at DESC
    LIMIT 5
  `;

  db.query(sql, callback);
};

