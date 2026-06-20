const express = require("express");
const router = express.Router();

// Import all route files
const userRoutes = require("./userRoutes");
const jobRoutes = require("./jobRoutes");
const authRoutes = require("./authRoutes");
const adminRoutes = require("./adminRoutes");

// Register all routes
router.use("/users", userRoutes);
router.use("/jobs", jobRoutes);
router.use("/auth", authRoutes);
router.use("/admin", adminRoutes);

// Health check route
router.get("/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Server is running",
        timestamp: new Date().toISOString()
    });
});

module.exports = router;