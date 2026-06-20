import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (!token || !userData) {
      navigate("/login");
      return;
    }

    setUser(JSON.parse(userData));
    fetchMyJobs(token);
  }, [navigate]);

  const fetchMyJobs = async (token) => {
    try {
      const response = await axios.get("http://localhost:5001/api/jobs/myjobs", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setJobs(response.data);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      if (error.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Logged Out Successfully");
    navigate("/login");
  };

  if (loading) {
    return <div style={{ textAlign: "center", padding: "3rem" }}>Loading...</div>;
  }

  const getStatusClass = (status) => {
    const classes = {
      pending: "status-pending",
      reviewed: "status-reviewed",
      accepted: "status-accepted",
      rejected: "status-rejected"
    };
    return classes[status] || "status-pending";
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand">JobPortal</div>
        <div className="navbar-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/jobs">Browse Jobs</Link>
          <span style={{ color: "#e94560" }}>👋 {user?.name}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Welcome, {user?.name}! 🎯</h1>
          <p>Track your job applications here</p>
        </div>

        <div className="stats">
          <div className="stat-card">
            <h3>Total Applications</h3>
            <div className="number">{jobs.length}</div>
          </div>
          <div className="stat-card">
            <h3>Pending</h3>
            <div className="number">{jobs.filter(j => j.status === "pending").length}</div>
          </div>
          <div className="stat-card">
            <h3>Accepted</h3>
            <div className="number">{jobs.filter(j => j.status === "accepted").length}</div>
          </div>
        </div>

        <h2 style={{ marginBottom: "1.5rem", color: "#1a1a2e" }}>
          My Applications
        </h2>

        {jobs.length === 0 ? (
          <div style={{ 
            textAlign: "center", 
            padding: "3rem", 
            background: "white",
            borderRadius: "15px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
          }}>
            <p style={{ fontSize: "1.2rem", color: "#666" }}>
              No jobs applied yet. 
              <Link to="/jobs" style={{ color: "#e94560", textDecoration: "none", marginLeft: "0.5rem" }}>
                Browse Jobs →
              </Link>
            </p>
          </div>
        ) : (
          <div className="jobs-grid">
            {jobs.map((job) => (
              <div key={job._id} className="job-card">
                <h3>{job.title}</h3>
                <p className="company">{job.company}</p>
                <p className="location">📍 {job.location}</p>
                <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "0.5rem" }}>
                  Applied: {new Date(job.appliedAt).toLocaleDateString()}
                </p>
                <span className={`status-badge ${getStatusClass(job.status)}`}>
                  {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;