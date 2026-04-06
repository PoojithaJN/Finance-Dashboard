const dashboardModel = require("../models/dashboardModel");

exports.getSummary = (req, res) => {
  dashboardModel.getSummary((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
};

exports.getCategorySummary = (req, res) => {
  dashboardModel.getCategorySummary((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

exports.getRecentRecords = (req, res) => {
  dashboardModel.getRecentRecords((err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

