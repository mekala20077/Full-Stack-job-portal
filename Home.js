import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Home() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    jobs: 0,
    companies: 0,
    users: 0
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
    }

    // Fetch some stats
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // You can create a stats API endpoint or use existing ones
      const token = localStorage.getItem("token");
      if (token) {
        const response = await axios.get("http://localhost:5000/api/jobs/all", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(prev => ({ ...prev, jobs: response.data.length }));
      }
    } catch (error) {
      console.log("Stats not available");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
    alert("Logged Out Successfully");
    navigate("/");
  };

  return (
    <div className="home-container">
      {/* NAVBAR */}
      <nav className="navbar home-navbar">
        <div className="navbar-brand">
          <span className="brand-icon">💼</span>
          JobPortal
        </div>
        <div className="navbar-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#testimonials">Testimonials</a>
          {isLoggedIn ? (
            <>
              <span className="user-greeting">👋 {user?.name}</span>
              <Link to="/dashboard" className="nav-btn dashboard-btn">Dashboard</Link>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-btn login-btn">Login</Link>
              <Link to="/register" className="nav-btn register-btn">Register</Link>
            </>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Find Your <span className="highlight">Dream Job</span>
              <br />
              Faster Than Ever
            </h1>
            <p>
              Connect with top companies, track your applications, 
              and land your dream career with JobPortal - the all-in-one 
              recruitment platform.
            </p>
            <div className="hero-buttons">
              {isLoggedIn ? (
                <>
                  <Link to="/dashboard" className="btn-primary">
                    Go to Dashboard →
                  </Link>
                  <Link to="/jobs" className="btn-secondary">
                    Browse Jobs
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/register" className="btn-primary">
                    Get Started Free
                  </Link>
                  <Link to="/login" className="btn-secondary">
                    Sign In
                  </Link>
                </>
              )}
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Active Jobs</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Companies</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Job Seekers</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="https://img.freepik.com/free-vector/job-interview-concept-illustration_114360-13420.jpg" 
              alt="Job Search"
              className="hero-img"
            />
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="features-section">
        <h2 className="section-title">Why Choose JobPortal?</h2>
        <p className="section-subtitle">
          Everything you need for a successful job search in one place
        </p>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Smart Job Matching</h3>
            <p>
              Get personalized job recommendations based on your skills, 
              experience, and career goals.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Application Tracking</h3>
            <p>
              Keep track of all your applications in one dashboard. 
              Know the status of each application instantly.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>Secure & Private</h3>
            <p>
              Your data is safe with us. Advanced encryption and 
              privacy controls keep your information protected.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Fast & Easy</h3>
            <p>
              Apply to jobs with one click. No more filling long forms 
              or uploading resumes multiple times.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="how-it-works-section">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">
          Three simple steps to your dream job
        </p>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-icon">📝</div>
            <h3>Create Profile</h3>
            <p>Sign up and build your professional profile with skills, experience, and education.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-icon">🔍</div>
            <h3>Find Jobs</h3>
            <p>Browse through thousands of job listings from top companies in your field.</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-icon">✅</div>
            <h3>Apply & Track</h3>
            <p>Apply instantly and track your applications status in real-time.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="testimonials-section">
        <h2 className="section-title">What Our Users Say</h2>
        <p className="section-subtitle">
          Real stories from people who found their dream jobs
        </p>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-avatar">👨‍💻</div>
            <p className="testimonial-text">
              "JobPortal helped me land my dream job at Google! 
              The application tracking feature kept me organized 
              throughout the process."
            </p>
            <h4>Rahul Sharma</h4>
            <span className="testimonial-role">Software Engineer at Google</span>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-avatar">👩‍💼</div>
            <p className="testimonial-text">
              "As a recruiter, I love how easy it is to find qualified 
              candidates. The platform saves me hours of screening time."
            </p>
            <h4>Priya Patel</h4>
            <span className="testimonial-role">HR Manager at Microsoft</span>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-avatar">👨‍🎓</div>
            <p className="testimonial-text">
              "I was a fresh graduate with no experience. JobPortal 
              helped me find my first job and start my career."
            </p>
            <h4>Amit Kumar</h4>
            <span className="testimonial-role">Junior Developer at Amazon</span>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Your Journey?</h2>
          <p>
            Join thousands of job seekers and recruiters who are already 
            using JobPortal to find and hire the best talent.
          </p>
          {isLoggedIn ? (
            <Link to="/jobs" className="btn-primary cta-btn">
              Find Your Dream Job Now
            </Link>
          ) : (
            <Link to="/register" className="btn-primary cta-btn">
              Get Started For Free
            </Link>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>JobPortal</h3>
            <p>
              Connecting talent with opportunity. 
              Building careers, one job at a time.
            </p>
            <div className="social-links">
              <a href="#"><span>📱</span></a>
              <a href="#"><span>🐦</span></a>
              <a href="#"><span>💼</span></a>
              <a href="#"><span>📺</span></a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <a href="#">About Us</a>
            <a href="#">Contact</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
          </div>
          <div className="footer-section">
            <h4>For Job Seekers</h4>
            <a href="#">Browse Jobs</a>
            <a href="#">Upload Resume</a>
            <a href="#">Job Alerts</a>
            <a href="#">Career Advice</a>
          </div>
          <div className="footer-section">
            <h4>For Employers</h4>
            <a href="#">Post a Job</a>
            <a href="#">Search Candidates</a>
            <a href="#">Pricing</a>
            <a href="#">Resources</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 JobPortal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;