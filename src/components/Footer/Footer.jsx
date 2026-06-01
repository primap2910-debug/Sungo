import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <>
      <footer className="footer">
        
        <div className="footer-top">
          <div className="footer-contact">
            <i className="fa-solid fa-phone"></i>
            <div>
              <span>Call Us 24/7</span>
              <h4>+91 8754201001</h4>
            </div>
          </div>

          <div className="footer-contact">
            <i className="fa-solid fa-envelope"></i>
            <div>
              <span>Make a Quote</span>
              <h4>Sungo@gmail.com</h4>
            </div>
          </div>

          <div className="footer-contact">
            <i className="fa-solid fa-location-dot"></i>
            <div>
              <span>Location</span>
              <h4>4517 Washington Ave.</h4>
            </div>
          </div>
        </div>

        <div className="footer-line"></div>

        
        <div className="footer-main">
          
          <div className="footer-col">
            <img
              src="https://themewagon.github.io/sungo/img/logo/white-logo.svg"
              className="footer-logo"
              alt="Sungo Logo"
            />

            <p>
              Phasellus ultricies aliquam volutpat ullamcorper laoreet neque, a
              lacinia curabitur lacinia mollis
            </p>

            <div className="footer-social">
              <i className="fa-brands fa-facebook-f"></i>
              <i className="fa-brands fa-x-twitter"></i>
              <i className="fa-brands fa-linkedin-in"></i>
              <i className="fa-brands fa-youtube"></i>
            </div>
          </div>

          
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li>Solar About</li>
              <li>Our Services</li>
              <li>Our Blogs</li>
              <li>FAQ'S</li>
              <li>Contact Us</li>
            </ul>
          </div>

          
          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              <li>Consultancy</li>
              <li>Solar System</li>
              <li>Solar Panel</li>
              <li>Style Guide</li>
              <li>License</li>
            </ul>
          </div>

          
          <div className="footer-col">
            <h3>Recent Posts</h3>

            <div className="recent-post">
              <img
                src="https://themewagon.github.io/sungo/img/news/pp1.jpg"
                alt="Post 1"
              />
              <div>
                <span>20 Feb, 2025</span>
                <p>2021 Batterman Award Honors Brad Burkhart</p>
              </div>
            </div>

            <div className="recent-post">
              <img
                src="https://themewagon.github.io/sungo/img/news/pp2.jpg"
                alt="Post 2"
              />
              <div>
                <span>15 Dec, 2025</span>
                <p>2021 Batterman Award Honors Brad Burkhart</p>
              </div>
            </div>
          </div>
        </div>

        
        <div className="footer-bottom">
          <p>© All Copyright 2025 by Solar Sungo</p>
          <div>
            <a href="#">Terms & Condition</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>

        
        <a 
          href="#" 
          className="scroll-top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <i className="fa-solid fa-arrow-up"></i>
        </a>
      </footer>
    </>
  );
}

export default Footer;
