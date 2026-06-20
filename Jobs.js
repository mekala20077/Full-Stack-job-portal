import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Jobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(null);

  // Sample job listings
  const jobListings = [
    { id: 1, title: "Full Stack Developer", company: "Google", location: "Bangalore", description: "Build scalable web applications using MERN stack" },
    { id: 2, title: "Frontend Developer", company: "Microsoft", location: "Hyderabad", description: "Create responsive UIs with React and TypeScript" },
    { id: 3, title: "Backend Developer", company: "Amazon", location: "Chennai", description: "Design and maintain RESTful APIs and microservices" },
    { id: 4, title: "DevOps Engineer", company: "AWS", location: "Remote", description: "Manage cloud infrastructure and CI/CD pipelines" },
    { id: 5, title: "Data Scientist", company: "IBM", location: "Pune", description: "Analyze data and build ML models" },
    { id: 6, title: "Product Manager", company: "Flipkart", location: "Mumbai", description: "Lead product development and feature planning" }
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (!token || !user) {
      navigate("/login");
      return;
    }

    setJobs(jobListings);
    setLoading(false);
  }, [navigate]);

  const handleApply = async (job) => {
    const token = localStorage.getItem("token");
    setApplying(job.id);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/jobs/apply",
        {
          title: job.title,
          company: job.company,
          location: job.location,
          description: job.description
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(response.data.message);
      
    } catch (error) {
      const message = error.response?.data?.message || "Failed to apply";
      alert(message);
    } finally {
      setApplying(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return <div style={{ textAlign: "center", padding: "3rem" }}>Loading...</div>;
  }

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand">JobPortal</div>
        <div className="navbar-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/jobs">Browse Jobs</Link>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-container">
        <h1 style={{ color: "#1a1a2e", marginBottom: "1.5rem" }}>
          Available Jobs 🎯
        </h1>
        <p style={{ color: "#666", marginBottom: "2rem" }}>
          Apply to jobs that match your skills
        </p>

        <div className="jobs-grid">
          {jobs.map((job) => (
            <div key={job.id} className="job-card">
              <h3>{job.title}</h3>
              <p className="company">{job.company}</p>
              <p className="location">📍 {job.location}</p>
              <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "1rem" }}>
                {job.description}
              </p>
              <button 
                className="apply-btn"
                onClick={() => handleApply(job)}
                disabled={applying === job.id}
              >
                {applying === job.id ? "Applying..." : "Apply Now"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Jobs;