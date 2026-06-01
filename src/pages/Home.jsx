import { useState, useEffect } from "react";
import "./Home.css";


import hero1 from "../assets/img/hero-1.jpg";
import hero2 from "../assets/img/hero-2.jpg";
import hero3 from "../assets/img/hero-3.jpg";
import image1 from "../assets/img/image.png";

function Home() {
  return (
    <>
      <Contact />
    </>
  );
}
function Contact() {
  return (
    <>
      <Hero />
      <About />
      <Brands />
      <Service />
      <Cta />
      <Process />
      <Achievement />
      <Scroll />
      <Team />
      <Testimonials />
      <Blog />
    </>
  )
}

function Hero() {
  const images = [hero1, hero2, hero3];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${images[current]})`,
      }}
    >
      <div className="hero-content">
        <h1>
          Powering The Future <br />
          With Renewable
        </h1>
        <button>VIEW OUR PROJECTS</button>
      </div>
    </section>
  );
}

function About() {
  return (
    <>
      <section className="about">
        <div className="about-container">
          <div className="about-image">
            <img
              src="https://themewagon.github.io/sungo/img/about/05.png"
              alt="solar"
            />
            <div className="play-btn">
              <i className="fa-solid fa-play"></i>
            </div>
          </div>

          <div className="about-content">
            <h5>ABOUT US</h5>
            <h2>
              Welcome To Solaren Solar <br />
              Power Energy System
            </h2>

            <p>
              It is a long established fact that a reader will be distracted the
              readable content of a page when looking at layout the point.
            </p>

            <hr />

            <div className="about-flex">
              <div className="about-list">
                <p>
                  <i
                    className="fa-solid fa-check"
                    style={{ color: "#2e7d32" }}
                  ></i>
                  Branding and design Identity
                </p>

                <p>
                  <i
                    className="fa-solid fa-check"
                    style={{ color: "#2e7d32" }}
                  ></i>
                  Web site Marketing Solutions
                </p>

                <p>
                  <i
                    className="fa-solid fa-check"
                    style={{ color: "#2e7d32" }}
                  ></i>
                  Unlimited Download Data
                </p>
              </div>

              <div className="client-box">
                <h3>6,561+</h3>
                <span>Satisfied Clients</span>
              </div>
            </div>

            <div className="about-bottom">
              <a href="#" className="explore-btn">
                Explore More
                <i
                  className="fa-solid fa-angle-right"
                  style={{ color: "white" }}
                ></i>
              </a>

              <div className="call-box">
                <div className="call-icon">
                  <i
                    className="fa-solid fa-phone"
                    style={{ color: "white" }}
                  ></i>
                </div>

                <div>
                  <small>Call Us Now</small>
                  <p>+208-555-0112</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Brands() {
  return (
    <>
      <section className="brands">
        <div className="brands-container">
          <div className="brands-title">
            <span></span>
            <h3>1k + Brands Trust Us</h3>
            <span></span>
          </div>

          <div className="logo-slider">
            <div className="logo-track" id="logoTrack">
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />

              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
              <img src="https://themewagon.github.io/sungo/img/brand.png" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Service() {
  return (
    <>
      <section className="services">
        <div className="services-container">

          <div className="services-header">
            <div>
              <h5>SERVICES WE OFFER</h5>
              <h2>
                Provide Comprehensive <br />
                Ecological Service
              </h2>
            </div>
            <a href="#" className="service-btn">
              See All Services <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>

          <div className="service-cards">

            <div className="card">
              <div className="card-img">
                <img
                  src="https://themewagon.github.io/sungo/img/service/02.jpg"
                  alt="Weed Extraction"
                />
                <div className="icon-box">
                  <img
                    src="https://themewagon.github.io/sungo/img/achievement-icon/03.svg"
                    alt="icon"
                  />
                </div>
              </div>
              <div className="card-content">
                <h3>Weed Extraction</h3>
                <p>accumsan. Pellentesque in magna tincidunt, this is.</p>
              </div>
              <div className="watermark">
                <img src="https://themewagon.github.io/sungo/img/achievement-icon/03.svg" alt="watermark" />
              </div>
            </div>

            <div className="card">
              <div className="card-img">
                <img
                  src="https://themewagon.github.io/sungo/img/service/03.jpg"
                  alt="Pristine Garden"
                />
                <div className="icon-box">
                  <img
                    src="https://themewagon.github.io/sungo/img/achievement-icon/02.svg"
                    alt="icon"
                  />
                </div>
              </div>
              <div className="card-content">
                <h3>Pristine Garden</h3>
                <p>accumsan. Pellentesque in magna tincidunt, this is.</p>
              </div>
              <div className="watermark">
                <img src="https://themewagon.github.io/sungo/img/achievement-icon/02.svg" alt="watermark" />
              </div>
            </div>

            <div className="card">
              <div className="card-img">
                <img
                  src="https://themewagon.github.io/sungo/img/service/04.jpg"
                  alt="Garden Renewal"
                />
                <div className="icon-box">
                  <img
                    src="https://themewagon.github.io/sungo/img/achievement-icon/03.svg"
                    alt="icon"
                  />
                </div>
              </div>
              <div className="card-content">
                <h3>Garden Renewal</h3>
                <p>accumsan. Pellentesque in magna tincidunt, this is.</p>
              </div>
              <div className="watermark">
                <img src="https://themewagon.github.io/sungo/img/achievement-icon/03.svg" alt="watermark" />
              </div>
            </div>

            <div className="card">
              <div className="card-img">
                <img
                  src="https://themewagon.github.io/sungo/img/service/05.jpg"
                  alt="SolarEdge Services"
                />
                <div className="icon-box">
                  <img
                    src="https://themewagon.github.io/sungo/img/achievement-icon/04.svg"
                    alt="icon"
                  />
                </div>
              </div>
              <div className="card-content">
                <h3>SolarEdge Services</h3>
                <p>accumsan. Pellentesque in magna tincidunt, this is.</p>
              </div>
              <div className="watermark">
                <img src="https://themewagon.github.io/sungo/img/achievement-icon/04.svg" alt="watermark" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Cta() {
  return (
    <>
      <section className="cta">
        <div className="cta-container">
          <div className="cta-content">

            <div className="cta-call">
              <div className="cta-icon">
                <i className="fa-solid fa-phone"></i>
              </div>
              <div>
                <small>Call Us Now</small>
                <h3>+91 8545011401</h3>
              </div>
            </div>


            <div className="cta-text">
              <h2>
                Renewable Energy That <br />
                Benefits Everyone
              </h2>
            </div>


            <div className="cta-btn">
              <a href="#">
                Get A Quote <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Process() {
  return (
    <>
      <section className="process">
        <div className="process-container">

          <div className="process-header">
            <h5>OUR PROCESS</h5>
            <h2>Our Work Process</h2>
          </div>


          <div className="process-steps">

            <div className="step">
              <div className="circle">
                <span className="number">1</span>
                <i className="fa-solid fa-leaf"></i>
              </div>
              <h3>Project Planning</h3>
              <p>In a free hour, when our power of choice is untrammeled and</p>
            </div>


            <div className="step">
              <div className="circle">
                <span className="number">2</span>
                <i className="fa-solid fa-desktop"></i>
              </div>
              <h3>Research & Analysis</h3>
              <p>In a free hour, when our power of choice is untrammeled and</p>
            </div>


            <div className="step">
              <div className="circle">
                <span className="number">3</span>
                <i className="fa-solid fa-solar-panel"></i>
              </div>
              <h3>Solar Installation</h3>
              <p>In a free hour, when our power of choice is untrammeled and</p>
            </div>


            <div className="step">
              <div className="circle">
                <span className="number">4</span>
                <i className="fa-solid fa-handshake"></i>
              </div>
              <h3>LuxSolar Dynamics</h3>
              <p>In a free hour, when our power of choice is untrammeled and</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Achievement() {
  return (
    <>
      <section className="achievement">
        <div className="achievement-container">

          <div className="achievement-left">
            <h5>ACHIEVEMENT</h5>
            <h2>
              Powering The <br />
              Future With The <br />
              Renew
            </h2>
          </div>


          <div className="achievement-right">
            <div className="counter">
              <img
                src="https://themewagon.github.io/sungo/img/achievement-icon/01.svg"
                alt="Satisfied Clients"
              />
              <h3>6,561+</h3>
              <p>Satisfied Clients</p>
            </div>

            <div className="divider"></div>

            <div className="counter">
              <img
                src="https://themewagon.github.io/sungo/img/achievement-icon/02.svg"
                alt="Finished Projects"
              />
              <h3>600+</h3>
              <p>Finished Projects</p>
            </div>

            <div className="divider"></div>

            <div className="counter">
              <img
                src="https://themewagon.github.io/sungo/img/achievement-icon/03.svg"
                alt="Skilled Experts"
              />
              <h3>250+</h3>
              <p>Skilled Experts</p>
            </div>

            <div className="divider"></div>

            <div className="counter">
              <img
                src="https://themewagon.github.io/sungo/img/achievement-icon/04.svg"
                alt="Media Posts"
              />
              <h3>590+</h3>
              <p>Media Posts</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Scroll() {
  return (
    <>
      <section className="scroll-section">
        <div className="scroll-wrapper">
          <div className="scroll-content">
            <span>IT Solution</span>
            <span className="star">
              <i
                className="fa-solid fa-asterisk"
                style={{ color: "hsl(128, 66%, 34%)" }}
              ></i>
            </span>

            <span>Technology</span>
            <span className="star">
              <i
                className="fa-solid fa-asterisk"
                style={{ color: "hsl(128, 66%, 34%)" }}
              ></i>
            </span>

            <span>Data Security</span>
            <span className="star">
              <i
                className="fa-solid fa-asterisk"
                style={{ color: "hsl(128, 66%, 34%)" }}
              ></i>
            </span>

            <span>Cyber Security</span>
            <span className="star">
              <i
                className="fa-solid fa-asterisk"
                style={{ color: "hsl(128, 66%, 34%)" }}
              ></i>
            </span>



            <span>IT Solution</span>
            <span className="star">
              <i
                className="fa-solid fa-asterisk"
                style={{ color: "hsl(128, 66%, 34%)" }}
              ></i>
            </span>

            <span>Technology</span>
            <span className="star">
              <i
                className="fa-solid fa-asterisk"
                style={{ color: "hsl(128, 66%, 34%)" }}
              ></i>
            </span>

            <span>Data Security</span>
            <span className="star">
              <i
                className="fa-solid fa-asterisk"
                style={{ color: "hsl(128, 66%, 34%)" }}
              ></i>
            </span>

            <span>Cyber Security</span>
            <span className="star">
              <i
                className="fa-solid fa-asterisk"
                style={{ color: "hsl(128, 66%, 34%)" }}
              ></i>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
function Team() {
  return (
    <>
      <section className="team">
        <div className="team-container">

          <div className="team-header">
            <div>
              <h5>TEAM MEMBERS</h5>
              <h2>Our Dedicated Team Members</h2>
            </div>
            <a href="#" className="team-btn">
              All Member →
            </a>
          </div>


          <div className="team-cards">

            <div className="team-card">
              <div className="team-img">
                <img
                  src="https://themewagon.github.io/sungo/img/team/04.jpg"
                  alt="Marvin McKinney"
                />
                <div className="share">
                  <i className="fa-solid fa-share-nodes"></i>
                </div>
              </div>
              <div className="team-content">
                <h3>Marvin McKinney</h3>
                <p>Web Designer</p>
              </div>
            </div>


            <div className="team-card">
              <div className="team-img">
                <img
                  src="https://themewagon.github.io/sungo/img/team/05.jpg"
                  alt="Marvin McKinney"
                />
                <div className="share">
                  <i className="fa-solid fa-share-nodes"></i>
                </div>
              </div>
              <div className="team-content">
                <h3>Marvin McKinney</h3>
                <p>Web Designer</p>
              </div>
            </div>


            <div className="team-card active">
              <div className="team-img">
                <img
                  src="https://themewagon.github.io/sungo/img/team/07.jpg"
                  alt="Marvin McKinney"
                />
                <div className="share">
                  <i className="fa-solid fa-share-nodes"></i>
                </div>
              </div>
              <div className="team-content">
                <h3>Marvin McKinney</h3>
                <p>Web Designer</p>
              </div>
            </div>


            <div className="team-card">
              <div className="team-img">
                <img
                  src={image1}
                  alt="Marvin McKinney"
                />
                <div className="share">
                  <i className="fa-solid fa-share-nodes"></i>
                </div>
              </div>
              <div className="team-content">
                <h3>Marvin McKinney</h3>
                <p>Web Designer</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Testimonials() {
  return (
    <>
      <section className="testimonials">
        <div className="testimonials-container">
          <div className="testimonials-header">
            <h5>TESTIMONIALS</h5>
            <h2>
              Here Is Some Clients
              <br />
              Feedbacks
            </h2>
          </div>

          <div className="testimonial-slider">
            <div className="testimonial-track" id="testimonialTrack">

              <div className="testimonial-card">
                <div className="testimonial-top">
                  <img
                    src="https://themewagon.github.io/sungo/img/testimonial/02.jpg"
                    alt="Kathryn Murphy"
                  />
                  <div>
                    <h3>Kathryn Murphy</h3>
                    <span>Web Designer</span>
                    <div className="stars">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </div>
                  </div>
                </div>
                <p>
                  Consectetur adipiscing elit. Integer nunc viverra laoreet est
                  porta pretium metus aliquam.
                </p>
              </div>


              <div className="testimonial-card">
                <div className="testimonial-top">
                  <img
                    src="https://themewagon.github.io/sungo/img/testimonial/03.jpg"
                    alt="Albert Flores"
                  />
                  <div>
                    <h3>Albert Flores</h3>
                    <span>Medical Assistant</span>
                    <div className="stars">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </div>
                  </div>
                </div>
                <p>
                  Consectetur adipiscing elit. Integer nunc viverra laoreet est
                  porta pretium metus aliquam.
                </p>
              </div>



              <div className="testimonial-card">
                <div className="testimonial-top">
                  <img
                    src="https://themewagon.github.io/sungo/img/testimonial/02.jpg"
                    alt="Kathryn Murphy"
                  />
                  <div>
                    <h3>Kathryn Murphy</h3>
                    <span>Web Designer</span>
                    <div className="stars">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </div>
                  </div>
                </div>
                <p>
                  Consectetur adipiscing elit. Integer nunc viverra laoreet est
                  porta pretium metus aliquam.
                </p>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-top">
                  <img
                    src="https://themewagon.github.io/sungo/img/testimonial/03.jpg"
                    alt="Albert Flores"
                  />
                  <div>
                    <h3>Albert Flores</h3>
                    <span>Medical Assistant</span>
                    <div className="stars">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </div>
                  </div>
                </div>
                <p>
                  Consectetur adipiscing elit. Integer nunc viverra laoreet est
                  porta pretium metus aliquam.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
function Blog() {
  return (
    <>
      <section className="blog">
        <div className="blog-container">
          <div className="blog-header">
            <div>
              <h5>LATEST BLOG</h5>
              <h2>Our Latest Blog</h2>
            </div>
          </div>

          <div className="blog-grid">

            <div className="blog-card">
              <div className="blog-img">
                <img
                  src="https://themewagon.github.io/sungo/img/news/08.jpg"
                  alt="Bill Gates Clean Energy"
                />
                <div className="date-badge">
                  <h4>10</h4>
                  <span>Feb</span>
                </div>
              </div>

              <div className="blog-content">
                <div className="blog-meta">
                  <span>
                    <i className="fa-regular fa-user"></i> By Admin
                  </span>
                  <span>
                    <i className="fa-solid fa-tag"></i> Cyber Security
                  </span>
                </div>
                <h3>Bill Gates Launches Clean Energy Panels</h3>
              </div>
            </div>


            <div className="blog-card">
              <div className="blog-img">
                <img
                  src="https://themewagon.github.io/sungo/img/news/07.jpg"
                  alt="Metal Roofing Solar"
                />
                <div className="date-badge">
                  <h4>20</h4>
                  <span>May</span>
                </div>
              </div>

              <div className="blog-content">
                <div className="blog-meta">
                  <span>
                    <i className="fa-regular fa-user"></i> By Admin
                  </span>
                  <span>
                    <i className="fa-solid fa-tag"></i> UI/UX Design
                  </span>
                </div>
                <h3>Metal Roofing: The Best For Solar Panels</h3>
              </div>
            </div>


            <div className="blog-card">
              <div className="blog-img">
                <img
                  src="https://themewagon.github.io/sungo/img/news/05.jpg"
                  alt="Solar Innovations"
                />
                <div className="date-badge">
                  <h4>10</h4>
                  <span>Jun</span>
                </div>
              </div>

              <div className="blog-content">
                <div className="blog-meta">
                  <span>
                    <i className="fa-regular fa-user"></i> By Admin
                  </span>
                  <span>
                    <i className="fa-solid fa-tag"></i> Cyber Security
                  </span>
                </div>
                <h3>Exploring The Latest Innovations In Solar</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
export default Home;
