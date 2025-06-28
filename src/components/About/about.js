import React from "react";
import "./styles.css";
import profileImg from "../../assets/profile-img.jpeg";

function About() {
  return (
    <section id="about" className="about section">
      <div className="container section-title" data-aos="fade-up">
        <div className="about-badge"> 
          <img src={profileImg} alt="Profile" className="about-avatar" />
        </div>
        <h2>About Me</h2>
        <h3 className="about-subtitle">Aspiring Software Engineer & Fitness Enthusiast</h3>
        <hr className="about-divider" />
        <div className="about-highlight-card fade-in">
          <p>
            I'm a Final year Computer Science Engineering student with a strong
            passion for building efficient, scalable, and impactful web
            applications. From back-end development to front-end integration, I
            enjoy solving real-world problems through clean, functional code and
            continuous innovation.
          </p>
        </div>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4 justify-content-center">
          <div className="col-lg-8 content fade-in">
            <h2 className="about-section-title">🚀 Passionate Developer & Lifelong Learner</h2>
            <p className="fst-italic py-3">
              Turning coffee into code, and ideas into interactive experiences.
            </p>
            <div className="row about-info-row">
              <div className="col-lg-6">
                <ul>
                  <li>
                    <i className="bi bi-chevron-right"></i>{" "}
                    <strong>DOB:</strong> <span>5th January 2004</span>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right"></i>{" "}
                    <strong>Phone:</strong> <span>+91 7276001377</span>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right"></i>{" "}
                    <strong>City:</strong>{" "}
                    <span>Nashik, Maharashtra, India</span>
                  </li>
                </ul>
              </div>
              <div className="col-lg-6">
                <ul>
                  <li>
                    <i className="bi bi-chevron-right"></i>{" "}
                    <strong>Age:</strong> <span>21</span>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right"></i>{" "}
                    <strong>Degree:</strong>{" "}
                    <span>Bachelors of Engineering</span>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right"></i>{" "}
                    <strong>Email:</strong>{" "}
                    <span>vyankateshmagare2004@gmail.com</span>
                  </li>
                </ul>
              </div>
            </div>
            <p className="py-3">
              In my free time, I enjoy keeping fit through regular gym
              sessions, as I believe that a strong body complements a strong
              mind. This balance fuels my ability to stay focused, disciplined,
              and motivated—whether I'm debugging code or setting new personal
              records.
            </p>
            <div className="about-extra">
              <span className="about-extra-badge"><i className="bi bi-lightning-charge"></i> Always up for a challenge!</span>
              <span className="about-extra-badge"><i className="bi bi-graph-up"></i> Growth Mindset</span>
              <span className="about-extra-badge"><i className="bi bi-people"></i> Team Player</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
