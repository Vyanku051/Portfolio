import React from 'react';
import "./styles.css";

function Service() {
  return (
    <section id="services" className="services section services-spaced">
      <div className="container section-title" data-aos="fade-up">
        <h2 className="services-heading-centered">Services</h2>
        <p>
          As a passionate Computer Science Engineering student, I offer a wide range of tech services including web development, software solutions, and collaborative project development. Whether it's crafting intuitive interfaces or building powerful backend systems, I'm all in. Additionally, I leverage my discipline in fitness and deep knowledge in nutrition to offer personal fitness training and nutrition guidance.
        </p>
      </div>

      <div className="container">
        <div className="row gy-4">

          {/* Web Development */}
          <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
            <div className="service-item item-cyan position-relative">
              <div className="icon">
                <i className="bi bi-code-slash"></i>
              </div>
              <span className="stretched-link">
                <h3>Web Development</h3>
              </span>
              <p>Designing and building responsive websites with modern frameworks and clean UI/UX principles.</p>
            </div>
          </div>

          {/* Software Engineering */}
          <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
            <div className="service-item item-orange position-relative">
              <div className="icon">
                <i className="bi bi-cpu"></i>
              </div>
              <span className="stretched-link">
                <h3>Software Engineering</h3>
              </span>
              <p>Developing efficient, scalable software solutions with a strong foundation in algorithms and data structures.</p>
            </div>
          </div>

          {/* Project Collaboration */}
          <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
            <div className="service-item item-teal position-relative">
              <div className="icon">
                <i className="bi bi-diagram-3"></i>
              </div>
              <span className="stretched-link">
                <h3>Project Collaboration</h3>
              </span>
              <p>Team-oriented development and version control expertise using Git & GitHub for efficient collaboration.</p>
            </div>
          </div>

          {/* Backend Development */}
          <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="400">
            <div className="service-item item-red position-relative">
              <div className="icon">
                <i className="bi bi-gear"></i>
              </div>
              <span className="stretched-link">
                <h3>Backend Development</h3>
              </span>
              <p>Creating robust server-side logic and APIs using Node.js, Express, and other modern backend tools.</p>
            </div>
          </div>

          {/* Problem Solving */}
          <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="500">
            <div className="service-item item-indigo position-relative">
              <div className="icon">
                <i className="bi bi-lightbulb"></i>
              </div>
              <span className="stretched-link">
                <h3>Problem Solving</h3>
              </span>
              <p>Solving complex problems using structured logic and analytical thinking, often through competitive programming.</p>
            </div>
          </div>

          {/* Open Source Contributions */}
          <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="600">
            <div className="service-item item-pink position-relative">
              <div className="icon">
                <i className="bi bi-people"></i>
              </div>
              <span className="stretched-link">
                <h3>Open Source Contributions</h3>
              </span>
              <p>Engaging in the developer community by contributing to open source projects and exploring new technologies.</p>
            </div>
          </div>

          {/* Fitness & Nutrition Guidance */}
          <div className="col-lg-4 col-md-6 service-center" data-aos="fade-up" data-aos-delay="700">
            <div className="service-item item-green position-relative">
              <div className="icon">
                <i className="bi bi-heart-pulse"></i>
              </div>
              <span className="stretched-link">
                <h3>Fitness & Nutrition Guidance</h3>
              </span>
              <p>Providing personalized fitness training and nutrition advice, combining discipline from the gym with strategic planning for peak performance.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Service;
