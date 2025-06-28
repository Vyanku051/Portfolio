import React from 'react';
import "./styles.css";



function Resume() {
  return (
    // Resume Section
    <section id="resume" className="resume section resume-spaced">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2 className="resume-heading-centered">Resume</h2>
        <p>
          I'm passionate about solving problems through technology and building impactful software
          solutions. With a solid foundation in coding, I focus on creating clean, scalable systems
          that enhance user experience and efficiency. Whether working solo or with a team, I
          prioritize high-quality, real-world solutions and continuously learn to stay ahead of new
          challenges. My goal is to create software that makes a real difference.
        </p>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
            <h3 className="resume-title">Summary</h3>
            <div className="resume-item pb-0 fade-in-up">
              <h4>Vyankatesh Magare</h4>
              <p>
                <em>
                  Dedicated and passionate Computer Science Engineering student with a focus on
                  full-stack development. Skilled in creating efficient, scalable web applications
                  and always striving to learn and adapt to new technologies.
                </em>
              </p>
              <ul>
                <li>Nashik, Maharashtra, India</li>
                <li>+91 7276001377</li>
                <li>vyankateshmagare2004@gmail.com</li>
              </ul>
            </div>

            <h3 className="resume-title">Education</h3>

            {/* Example of how to add additional education later:
            <div className="resume-item">
              <h4>Master of Fine Arts &amp; Graphic Design</h4>
              <h5>2015 - 2016</h5>
              <p><em>Rochester Institute of Technology, Rochester, NY</em></p>
              <p>Course details...</p>
            </div> */}

            <div className="resume-item fade-in-up">
              <h4>Bachelor of Engineering in Computer Science</h4>
              <h5>2022 - 2026</h5>
              <p>
                <em>
                  Pune Vidyarthi Griha's College of Engineering & S. S. Dhamankar Institute of
                  Management, Nashik
                </em>
              </p>
              <p>
                Currently pursuing my Bachelor's degree in Computer Science Engineering, focusing on
                software development, problem-solving, and building innovative solutions using
                cutting-edge technologies.
              </p>
            </div>
          </div>

          {/* You can uncomment and customize the professional experience section below */}
          {/*
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
            <h3 className="resume-title">Professional Experience</h3>

            <div className="resume-item fade-in-up">
              <h4>Senior Graphic Design Specialist</h4>
              <h5>2019 - Present</h5>
              <p><em>Experion, New York, NY</em></p>
              <ul>
                <li>Lead in the design, development, and implementation of communication materials</li>
                <li>Delegated tasks and supervised a 7-person team</li>
                <li>Assessed materials to ensure design quality and accuracy</li>
                <li>Oversaw production budgets from $2,000 to $25,000</li>
              </ul>
            </div>

            <div className="resume-item fade-in-up">
              <h4>Graphic Design Specialist</h4>
              <h5>2017 - 2018</h5>
              <p><em>Stepping Stone Advertising, New York, NY</em></p>
              <ul>
                <li>Developed logos, brochures, infographics, and more</li>
                <li>Managed up to 5 projects under tight deadlines</li>
                <li>Consulted clients on design strategy</li>
                <li>Presented 4+ design proposals per month</li>
              </ul>
            </div>
          </div>
          */}
        </div>
      </div>
    </section>
  );
}

export default Resume;
