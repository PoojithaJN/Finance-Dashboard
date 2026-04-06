const express = require("express");
const router = express.Router();
const financeController = require("../controllers/financeController");
const { verifyToken, checkRole } = require("../middleware/auth");

// Create record (admin only)
router.post("/", verifyToken, checkRole(["admin"]), financeController.createRecord);

// Dashboard summary - Admin, Analyst, Viewer
router.get("/dashboard", verifyToken, checkRole(["admin","analyst","viewer"]), financeController.getDashboardSummary);

// View records
router.get("/", verifyToken, checkRole(["admin", "analyst", "viewer"]), financeController.getRecords);

// Update record
router.put("/:id", verifyToken, checkRole(["admin"]), financeController.updateRecord);

// Delete record
router.delete("/:id", verifyToken, checkRole(["admin"]), financeController.deleteRecord);

module.exports = router;
