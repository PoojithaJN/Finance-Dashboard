const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const { verifyToken, checkRole } = require("../middleware/auth");

// Admin + Analyst can view summary
router.get("/summary", verifyToken, checkRole(["admin", "analyst"]), dashboardController.getSummary);

router.get("/category", verifyToken, checkRole(["admin", "analyst"]), dashboardController.getCategorySummary);

router.get("/recent", verifyToken, checkRole(["admin", "analyst", "viewer"]), dashboardController.getRecentRecords);

module.exports = router;
