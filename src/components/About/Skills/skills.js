import React, { useEffect, useRef, useState } from 'react';
import "./styles.css";

function Skills() {
  return (
    // Skills Section
    <section id="skills" className="skills section">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Skills</h2>
        <p>
          Experienced in full-stack web development with expertise in HTML, CSS, JavaScript, and PHP.
          Proficient in CMS tools like WordPress and UI/UX tools such as Photoshop. Additionally, I bring
          discipline and focus from my background as an athlete—with a deep commitment to gym training
          and nutrition that informs my strategic, results-driven mindset.
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row skills-content skills-animation">
          <div className="col-lg-6 col-md-6">
            <SkillBar name="HTML" value={100} />
            <SkillBar name="CSS" value={90} />
            <SkillBar name="JavaScript" value={75} />
            <SkillBar name="Fitness & Training Knowledge" value={100} />
          </div>
          <div className="col-lg-6 col-md-6">
            <SkillBar name="PHP" value={80} />
            <SkillBar name="WordPress/CMS" value={90} />
            <SkillBar name="Photoshop" value={55} />
            <SkillBar name="Nutrition Science" value={85} />
          </div>
        </div>
      </div>
    </section>
  );
}

// Reusable SkillBar component
function SkillBar({ name, value }) {
  const barRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (barRef.current) {
      observer.observe(barRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (barRef.current) {
      barRef.current.style.width = inView ? value + '%' : '0';
    }
  }, [inView, value]);

  return (
    <div className="progress">
      <span className="skill">
        <span>{name}</span> <i className="val">{value}%</i>
      </span>
      <div className="progress-bar-wrap">
        <div
          className="progress-bar"
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin="0"
          aria-valuemax="100"
          ref={barRef}
        ></div>
      </div>
    </div>
  );
}

export default Skills;
