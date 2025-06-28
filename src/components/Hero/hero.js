import React, { useEffect, useState } from "react";
import "../Hero/styles.css"; // Adjust the path as necessary
import heroBg from "../../assets/hero-bg.jpg"; // Import the hero background image
import profileImg from "../../assets/profile-img.jpeg"; // Import the profile image

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = [
    "Developer",
    "Problem Solver", 
    "Tech Enthusiast",
    "Lifelong Learner",
    "Athlete",
    "Fitness Enthusiast",
    "Nutrition Advocate"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section id="hero" className="hero section">
      <img src={heroBg} alt="Hero Background" className="hero-bg" />
      
      {/* Gradient Overlay */}
      <div className="hero-overlay"></div>
      
      {/* Animated Background Elements */}
      <div className="hero-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      <div className="container" data-aos="fade-up">
        <div className="hero-content">
          {/* Profile Image */}
          <div className="hero-profile">
            <div className="profile-image-container">
              <img src={profileImg} alt="Vyankatesh Magare" className="profile-image" />
              <div className="profile-glow"></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="greeting">Hello, I'm</span>
              <span className="name">Vyankatesh Magare</span>
            </h1>
            
            <p className="hero-subtitle">
              I'm a passionate{" "}
              <span className="typed-text">
                {roles[currentRole]}
                <span className="cursor">|</span>
              </span>
            </p>

            <p className="hero-description">
              Crafting digital experiences with code, solving complex problems, and building innovative solutions that make a difference.
            </p>

            {/* CTA Buttons */}
            <div className="hero-cta">
              <a href="#resume" className="btn btn-primary">
                <span>View My Work</span>
                <i className="arrow-icon">→</i>
              </a>
              <a href="https://drive.google.com/file/d/10xXbxnc3oS05Fdsk1qp4M0Lb3bxq-ANj/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <span>Download CV</span>
                <i className="download-icon">↓</i>
              </a>
            </div>

            {/* Social Links */}
            <div className="social-links">
              <a href="https://x.com/Vyanku_051" className="social-link" aria-label="Twitter">
                <i className="bi bi-twitter-x"></i>
                <span className="social-tooltip">Twitter</span>
              </a>
              <a href="https://www.instagram.com/vyankiee_051?igsh=OThyZjQyaXlqNW1v" className="social-link" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
                <span className="social-tooltip">Instagram</span>
              </a>
              <a href="https://www.linkedin.com/in/vyankatesh-magare-8b6565289/" className="social-link" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
                <span className="social-tooltip">LinkedIn</span>
              </a>
              <a href="https://github.com/yourusername" className="social-link" aria-label="GitHub">
                <i className="bi bi-github"></i>
                <span className="social-tooltip">GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-text">Scroll Down</div>
        <div className="scroll-arrow">
          <div className="scroll-arrow-inner"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
