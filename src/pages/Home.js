import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-wrapper">

      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-text">
            <h1>
              Share. Discover. <span>Excel.</span>
            </h1>
            <p>
              NoteStack is a modern academic collaboration platform that enables
              students to upload, organize, and discover high-quality notes
              across branches and semesters.
            </p>
            <div className="hero-buttons">
              <Link to="/register" className="primary-btn">
                Get Started
              </Link>
              <Link to="/login" className="secondary-btn">
                Login
              </Link>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="Students studying"
            />
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <h2>About NoteStack</h2>
          <p>
            NoteStack centralizes academic resources into one organized system.
            Instead of scattered PDFs and random file sharing, students can
            easily find structured notes based on subject, branch, and semester.
            Our goal is to make academic collaboration simple, accessible, and efficient.
          </p>
        </div>
      </section>

      <section className="features-section">
        <h2>Platform Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Easy Upload</h3>
            <p>Upload notes with proper subject, semester, and tagging structure.</p>
          </div>
          <div className="feature-card">
            <h3>Smart Search</h3>
            <p>Filter notes by branch, rating, and semester instantly.</p>
          </div>
          <div className="feature-card">
            <h3>Community Rating</h3>
            <p>Identify the best notes through peer ratings and feedback.</p>
          </div>
          <div className="feature-card">
            <h3>Secure Access</h3>
            <p>Authenticated user access ensures secure content sharing.</p>
          </div>
        </div>
      </section>

      <section className="how-section">
        <h2>How It Works</h2>
        <div className="how-grid">
          <div className="how-card">
            <h3>1. Register</h3>
            <p>Create an account and join the academic community.</p>
          </div>
          <div className="how-card">
            <h3>2. Upload</h3>
            <p>Upload structured notes with relevant metadata.</p>
          </div>
          <div className="how-card">
            <h3>3. Discover</h3>
            <p>Search and filter notes to find what you need.</p>
          </div>
          <div className="how-card">
            <h3>4. Download & Rate</h3>
            <p>Download high-quality notes and rate them.</p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-box">
          <h3>1200+</h3>
          <p>Notes Uploaded</p>
        </div>
        <div className="stat-box">
          <h3>5000+</h3>
          <p>Downloads</p>
        </div>
        <div className="stat-box">
          <h3>850+</h3>
          <p>Active Users</p>
        </div>
        <div className="stat-box">
          <h3>4.8</h3>
          <p>Average Rating</p>
        </div>
      </section>

      <section className="testimonial-section">
        <h2>What Students Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>
              “NoteStack made it easier to prepare for exams by finding organized notes quickly.”
            </p>
            <span>- Engineering Student</span>
          </div>
          <div className="testimonial-card">
            <p>
              “The rating system helps me choose the most reliable study materials.”
            </p>
            <span>- Computer Science Student</span>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Start Sharing Knowledge Today</h2>
        <Link to="/register" className="primary-btn">
          Create Free Account
        </Link>
      </section>

    </div>
  );
}

export default Home;
