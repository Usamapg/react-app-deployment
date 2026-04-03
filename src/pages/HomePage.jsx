import React from 'react';
import '../styles/HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <header className="header">
        <h1>Welcome to React App Deployment</h1>
        <p className="subtitle">Your modern React application</p>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h2>Build Amazing Web Applications</h2>
          <p>Deploy your React apps with ease and confidence using modern tools and best practices.</p>
          <button className="cta-button">Get Started</button>
        </div>
      </section>

      <section className="features">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Fast & Responsive</h3>
            <p>Lightning-fast performance and responsive design across all devices.</p>
          </div>
          <div className="feature-card">
            <h3>Easy Deployment</h3>
            <p>Streamlined deployment process for quick time-to-market.</p>
          </div>
          <div className="feature-card">
            <h3>Scalable</h3>
            <p>Built with scalability in mind to grow with your needs.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2026 React App Deployment. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;