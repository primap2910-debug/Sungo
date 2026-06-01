import React from 'react'
import "./Contact.css"

import video from "../assets/img/video.png"
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs'
function Contact() {
    return (
        <div>
            <ContactContact/>
        </div>
    )
}

function ContactContact(){
    return(
        <>
             <Breadcrumbs title="Contact"/>
             <ContactSection/>
        </>
    )   
}

function ContactSection(){
    return(
        <>
          <section className="contact-section">
                <div className="contact-container">
                    <div className="contact-info-card">
                        <div className="info-item">
                            <div className="icon-box">
                                <i className="fas fa-phone-alt" />
                            </div>
                            <div className="text-box">
                                <p>Call Us 7/24</p>
                                <h3>+208-555-0112</h3>
                            </div>
                        </div>
                        <div className="info-item">
                            <div className="icon-box">
                                <i className="far fa-envelope" />
                            </div>
                            <div className="text-box">
                                <p>Make a Quote</p>
                                <h3>Solar@Gmail.Com</h3>
                            </div>
                        </div>
                        <div className="info-item">
                            <div className="icon-box">
                                <i className="fas fa-map-marker-alt" />
                            </div>
                            <div className="text-box">
                                <p>Location</p>
                                <h3>4517 Washington Ave.</h3>
                            </div>
                        </div>
                        <div className="info-image">
                            <img src={video} alt="Support" />
                            <div className="play-btn">
                                <i className="fas fa-play" />
                            </div>
                        </div>
                    </div>
                    <div className="contact-form-area">
                        <h2>We'd Love To Hear From!</h2>
                        <p>Nullam varius, erat quis iaculis dictum, eros urna varius eros, ut blandit felis odio in turpis. Quisque rhoncus, eros in auctor ultrices.</p>
                        <form>
                            <div className="form-row">
                                <div className="input-group">
                                    <label>Your Name*</label>
                                    <input type="text" placeholder="Your Name" />
                                </div>
                                <div className="input-group">
                                    <label>Your Email*</label>
                                    <input type="email" placeholder="Your Email" />
                                </div>
                            </div>
                            <div className="input-group full-width">
                                <label>Write Message*</label>
                                <textarea placeholder="Write Message" defaultValue={""} />
                            </div>
                            <button type="submit" className="send-btn">Send Message <i className="fas fa-arrow-right" /></button>
                        </form>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Contact
