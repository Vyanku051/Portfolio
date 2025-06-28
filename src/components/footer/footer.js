import React from 'react';
import "./styles.css";

function Footer() {
  return (
    <footer id="footer" className="footer position-relative light-background">
      <div className="container">
        <h3 className="sitename"> </h3>
        <p>
          Through determination and hard work, we overcome obstacles that once seemed insurmountable. The pursuit of mastery requires both sacrifice and dedication, but it brings clarity and achievement in the end.
        </p>
        <div className="social-links d-flex justify-content-center">
          <a href="https://x.com/Vyanku_051" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-twitter-x"></i>
          </a>
          {/* <a href=""><i className="bi bi-facebook"></i></a> */}
          <a href="https://www.instagram.com/vyankiee_051?igsh=OThyZjQyaXlqNW1v" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-instagram"></i>
          </a>
          {/* <a href=""><i className="bi bi-facebook"></i></a> */}
          <a href="https://www.linkedin.com/in/vyankatesh-magare-8b6565289/" target="_blank" rel="noopener noreferrer">
            <i className="bi bi-linkedin"></i>
          </a>
        </div>
        <div className="container">
          <div className="copyright">
            <span>&copy; 2025</span>{' '}
            <strong className="px-1 sitename">Vyankatesh Magare</strong>{' '}
            <span>All Rights Reserved</span>
          </div>
          <div className="credits">
            Designed & Developed by <strong>Vyankatesh Magare</strong>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
