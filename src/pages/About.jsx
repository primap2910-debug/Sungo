import "./About.css";

import about1 from "../assets/img/about1.png";
import about2 from "../assets/img/about2.jpg";
import icon5 from "../assets/img/icon-5.svg";
import author from "../assets/img/author.png";
import sicon11 from "../assets/img/s-icon-11.svg";
import image1 from "../assets/img/image.png";
import Breadcrumbs from "../components/Breadcrumbs/Breadcrumbs";

function About() {
  return (
    <>
      <AboutContact/>
    </>
  );
}
function AboutContact() {
  return (
    <>
      <Breadcrumbs title="About us" />
      <Welcomeabout />
      <Offeringsection />
      <Scrollsection />
      <Team />
      <Brands />
    </>
  )
}

function Welcomeabout() {
  return (
    <>
      <section className="welcome-about-area">
        <div className="container welcome-flex">

          {/* Left Image Column */}
          <div className="welcome-img-column">
            <div className="image-stack">


              <div className="img-main">
                <img src={about1} alt="Solar Worker" />
              </div>

              <div className="img-sub">
                <img src={about2} alt="Solar Panel" />
              </div>

              <div className="experience-badge">
                <div className="exp-icon">
                  {/* <img src={} alt="Experience Icon" /> */}
                </div>
                <div className="exp-content">
                  <h3>
                    25 <span>Years</span>
                  </h3>
                  <p>Of Experience</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Text Column */}
          <div className="welcome-text-column">

            <div className="section-heading">
              <span className="tagline">ABOUT US</span>
              <h2>
                Welcome To Solaren Solar Power{" "}
                <span className="text-green">Energy System</span>
              </h2>
            </div>

            <p className="main-desc">
              It is a long established fact that a reader will be distracted
              the readable content of a page when looking at layout the point.
            </p>

            <div className="about-features">

              <div className="feature-card">
                <div className="f-icon-circle">
                  <img src={sicon11} alt="Energy Icon" />
                </div>
                <div className="f-info">
                  <h4>Energy System</h4>
                  <p>Aliquam erat volutpat Nullarn imperdiet</p>
                </div>
              </div>

              <div className="feature-card">
                <div className="f-icon-circle">
                  <img src={icon5} alt="Sun Icon" />
                </div>
                <div className="f-info">
                  <h4>Evergreen Sun</h4>
                  <p>Ut vehiculadictumst. Maecenas ante.</p>
                </div>
              </div>

            </div>

            <div className="welcome-footer-flex">
              <a href="#" className="explore-btn">
                Explore More <i className="fas fa-arrow-right"></i>
              </a>

              <div className="founder-profile">
                <img
                  src={author}
                  alt="Founder"
                  className="founder-thumb"
                />
                <div className="founder-details">
                  <h5>Ronald Richards</h5>
                  <span>Co, Founder</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  )
}

function Offeringsection() {
  return (
    <>
      <section className="offering-section">
        <div className="bg-shape shape-left"></div>
        <div className="bg-shape shape-right"></div>

        <div className="offering-container">
          <div className="section-header">
            <span className="offering-subtitle">OUR OFFERING</span>
            <h2 className="offering-title">
              Harnessing The Sun The Bright <br />
              Choice For Future
            </h2>
          </div>

          <div className="offering-wrapper">
            <div className="offer-card">
              <div className="icon-wrap">
                <i className="fas fa-globe"></i>
              </div>
              <h4>Website</h4>
            </div>

            <div className="offer-card">
              <div className="icon-wrap">
                <i className="fas fa-robot"></i>
              </div>
              <h4>Power</h4>
            </div>

            <div className="offer-card active-item">
              <div className="icon-wrap">
                <i className="fab fa-apple"></i>
              </div>
              <h4>Pane</h4>
              <div className="corner corner-top"></div>
              <div className="corner corner-bottom"></div>
            </div>

            <div className="offer-card">
              <div className="icon-wrap">
                <i className="fas fa-stopwatch"></i>
              </div>
              <h4>Solar Watch</h4>
            </div>

            <div className="offer-card">
              <div className="icon-wrap">
                <i className="fas fa-tv"></i>
              </div>
              <h4>Solar Tv</h4>
            </div>

            <div className="offer-card">
              <div className="icon-wrap">
                <i className="fas fa-rocket"></i>
              </div>
              <h4>IOT</h4>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Scrollsection() {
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
  )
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
  )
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
  )
}
export default About;
