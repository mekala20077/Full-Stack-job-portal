const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
    getDashboardStats,
    getAllUsersWithDetails,
    getAllJobsWithDetails,
    deleteUserByAdmin,
    deleteJobByAdmin,
    updateUserRole,
    getSystemLogs
} = require("../controllers/adminController");

// ALL ADMIN ROUTES REQUIRE AUTHENTICATION + ADMIN ROLE
router.use(authMiddleware);
router.use(roleMiddleware("admin"));

// DASHBOARD & STATS
router.get("/dashboard-stats", getDashboardStats);
router.get("/system-logs", getSystemLogs);

// USER MANAGEMENT
router.get("/users", getAllUsersWithDetails);
router.delete("/users/:id", deleteUserByAdmin);
router.put("/users/:id/role", updateUserRole);

// JOB MANAGEMENT
router.get("/jobs", getAllJobsWithDetails);
router.delete("/jobs/:id", deleteJobByAdmin);

module.exports = router;