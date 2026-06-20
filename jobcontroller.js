const Job = require("../models/Job");

// APPLY FOR JOB
exports.applyJob = async (req, res) => {
    try {
        const { title, company, location, description } = req.body;
        
        // Get user info from token
        const { email, name } = req.user;

        // Check if already applied
        const existingApplication = await Job.findOne({
            applicantEmail: email,
            title: title,
            company: company
        });

        if (existingApplication) {
            return res.status(400).json({ 
                message: "You have already applied for this job" 
            });
        }

        const newJob = new Job({
            title,
            company,
            location: location || "Remote",
            description: description || "No description provided",
            applicantEmail: email,
            applicantName: name
        });

        await newJob.save();

        res.status(201).json({ 
            message: "Job Applied Successfully",
            job: newJob
        });

    } catch (error) {
        console.error("Apply Job Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// GET MY APPLIED JOBS
exports.getMyJobs = async (req, res) => {
    try {
        const email = req.user.email;
        const jobs = await Job.find({ applicantEmail: email })
            .sort({ appliedAt: -1 });
        
        res.json(jobs);
    } catch (error) {
        console.error("Get My Jobs Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// GET ALL JOBS (for admin/recruiter)
exports.getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().sort({ appliedAt: -1 });
        res.json(jobs);
    } catch (error) {
        console.error("Get All Jobs Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// GET JOB BY ID
exports.getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }
        res.json(job);
    } catch (error) {
        console.error("Get Job By ID Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// UPDATE JOB STATUS (for recruiter/admin)
exports.updateJobStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const jobId = req.params.id;

        // Validate status
        const validStatuses = ["pending", "reviewed", "accepted", "rejected"];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ 
                message: "Invalid status. Must be: pending, reviewed, accepted, or rejected" 
            });
        }

        const job = await Job.findByIdAndUpdate(
            jobId,
            { status },
            { new: true, runValidators: true }
        );

        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.json({ 
            message: "Status updated successfully",
            job
        });
    } catch (error) {
        console.error("Update Job Status Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// DELETE JOB (for recruiter/admin)
exports.deleteJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        
        const job = await Job.findByIdAndDelete(jobId);
        if (!job) {
            return res.status(404).json({ message: "Job not found" });
        }

        res.json({ message: "Job deleted successfully" });
    } catch (error) {
        console.error("Delete Job Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};

// GET JOB STATS
exports.getJobStats = async (req, res) => {
    try {
        const totalApplications = await Job.countDocuments();
        const pendingApplications = await Job.countDocuments({ status: "pending" });
        const acceptedApplications = await Job.countDocuments({ status: "accepted" });
        const rejectedApplications = await Job.countDocuments({ status: "rejected" });

        res.json({
            total: totalApplications,
            pending: pendingApplications,
            accepted: acceptedApplications,
            rejected: rejectedApplications
        });
    } catch (error) {
        console.error("Get Job Stats Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};