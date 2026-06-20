const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { 
    applyJob, 
    getMyJobs, 
    getAllJobs,
    updateJobStatus,
    getJobById,
    deleteJob,
    getJobStats
} = require("../controllers/jobController");

// All job routes require authentication
router.use(authMiddleware);

// User routes
router.post("/apply", applyJob);
router.get("/myjobs", getMyJobs);
router.get("/stats", getJobStats);

// Job management routes
router.get("/all", getAllJobs);
router.get("/:id", getJobById);
router.put("/:id/status", updateJobStatus);
router.delete("/:id", deleteJob);

module.exports = router;