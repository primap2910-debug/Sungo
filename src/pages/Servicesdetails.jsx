import { Link } from 'react-router-dom';
import React, { useState } from "react";
import './Servicesdetails.css';
import detailsVideo from "../assets/img/details-video.jpg";
import details1 from "../assets/img/details-1.jpg";
import details2 from "../assets/img/details-2.jpg";
import details3 from "../assets/img/details-3.jpg";
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';

function Servicesdetails() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Where Should I Incorporate My Business?",
      answer:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't.",
    },
    {
      question: "How Long Should A Business Plan Be?",
      answer:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't.",
    },
    {
      question: "What Is Included In Your Services?",
      answer:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't.",
    },
    {
      question: "What Type Of Company Is Measured?",
      answer:
        "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't.",
    },
  ];
  return (
    <>
        <ServiceDetailsContact/>
    </>
  );
}
function ServiceDetailsContact() {
  return (
    <>
      <Breadcrumbs title="Services Details" />
      <ServiceDetails/>
    </>
  )
}

function ServiceDetails() {
  return (
    <>
      <section className="service-details-area">
        <div className="container">
          <div className="details-layout">

            {/* Sidebar */}
            <aside cl assName="sidebar">
              <div className="sidebar-widget">
                <h3 className="widget-title">All Services</h3>
                <ul className="service-list">
                  <li><a href="#">Cleaning Solution <i className="fas fa-arrow-right"></i></a></li>
                  <li><a href="#">Plumbing Solution <i className="fas fa-arrow-right"></i></a></li>
                  <li className="active"><a href="#">Air Conditioning <i className="fas fa-arrow-right"></i></a></li>
                  <li><a href="#">Electricity Solution <i className="fas fa-arrow-right"></i></a></li>
                  <li><a href="#">Mechanic Solution <i className="fas fa-arrow-right"></i></a></li>
                </ul>
              </div>

              <div className="sidebar-widget opening-hours">
                <h3 className="widget-title">Opening Hours</h3>
                <ul className="sidebar-list">
                  <li><i className="far fa-clock"></i> Mon - Sat: 10.00 AM - 4.00 PM</li>
                  <li><i className="far fa-clock"></i> Sun: 09.00 AM - 4.00 PM</li>
                  <li><i className="far fa-clock"></i> Friday: Closed</li>
                  <li><i className="far fa-clock"></i> Emergency: 24 hours</li>
                </ul>
              </div>

              <div className="sidebar-support-banner">
                <div className="support-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <h4>Need Help? Call Here</h4>
                <a href="tel:+2085550112">+91 8754201001</a>
              </div>
            </aside>

            {/* Main Content */}
            <div className="main-content">
              <div className="featured-img">
                <img src={details1} alt="Solar Panels" />
              </div>

              <div className="service-text">
                <h2>Market Office Space Cleaning</h2>

                <p>
                  The is ipsum dolor sit amet consectetur adipiscing elit. Fusce is
                  eleifend porta arcu In hac habitasse the platea thelorem turpoi
                  dictumst.
                </p>

                {/* Benefits Section */}
                <div className="benefits-section">
                  <div className="benefit-video-box">
                    <img src={detailsVideo} alt="Video Thumb" />
                    <a href="#" className="play-icon">
                      <i className="fas fa-play"></i>
                    </a>
                  </div>

                  <div className="benefit-list">
                    <h3>Benefits With Our Service</h3>
                    <p>Fusce is eleifend porta arcu In hac habitasse</p>
                    <ul>
                      <li><i className="far fa-check-circle"></i> Branding and design Identity</li>
                      <li><i className="far fa-check-circle"></i> Web site Marketing Solutions</li>
                      <li><i className="far fa-check-circle"></i> Unlimited Download Data</li>
                    </ul>
                  </div>
                </div>

                {/* Gallery */}
                <div className="content-gallery">
                  <img src={details2} alt="Workers" />
                  <img src={details3} alt="Engineers" />
                </div>

                {/* FAQ Section */}
                <div className="faq-section">
                  <h2>Most Common Question?</h2>
                  <p>
                    The is ipsum dolor sit amet consectetur adipiscing elit.
                  </p>

                  {/* <div className="accordion">
                    {faqs.map((faq, index) => (
                      <div
                        className={`acc-item ${activeIndex === index ? "active" : ""}`}
                        key={index}
                      >
                        <div
                          className="acc-header"
                          onClick={() => toggleAccordion(index)}
                        >
                          {faq.question}
                          <i className="fas fa-chevron-right"></i>
                        </div>

                        {activeIndex === index && (
                          <div className="acc-body">
                            <p>{faq.answer}</p>
                          </div>
                        )}
                      </div>
                  ))}
                  </div> */}
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
export default Servicesdetails;