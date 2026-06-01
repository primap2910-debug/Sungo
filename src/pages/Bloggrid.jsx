import "./Bloggrid.css";

import React from 'react'


import grid01 from "../assets/img/grid01.png";
import grid02 from "../assets/img/grid02.png";
import grid03 from "../assets/img/grid03.png";
import grid04 from "../assets/img/grid04.png";
import grid05 from "../assets/img/grid05.png";
import Breadcrumbs from "../components/Breadcrumbs/Breadcrumbs";


function Bloggrid() {
    return (
        <BlogContact />
    )
}
function BlogContact() {
    return (
        <>
            <Breadcrumbs title="Blog Grid" />
            <Blog />
        </>
    )
}

function Blog() {
    return (
        <>
            <section className="solar-section">
                <div className="main-container">
                    <div className="blog-grid">
                        <div className="blog-item">
                            <div className="img-box">
                                <img src={grid01} alt="Solar Worker" />
                                <div className="date-tag">17 <br /> <span>Feb</span></div>
                            </div>
                            <div className="blog-text">
                                <div className="meta-data">
                                    <span><i className="far fa-user" /> By Admin</span>
                                    <span><i className="fa fa-tag" /> IT Services</span>
                                </div>
                                <h3 className="blog-title">Growth Of Clean Energy Part Of Solution</h3>
                                <a href="#" className="read-more">Read More <i className="fa-solid fa-arrow-right" /></a>
                            </div>
                        </div>
                        <div className="blog-item">
                            <div className="img-box">
                                <img src={grid02} alt="Engineers" />
                                <div className="date-tag">20 <br /> <span>May</span></div>
                            </div>
                            <div className="blog-text">
                                <div className="meta-data">
                                    <span><i className="far fa-user" /> By Admin</span>
                                    <span><i className="fa fa-tag" /> UI/UX Design</span>
                                </div>
                                <h3 className="blog-title">Metal Roofing: The Best For Solar Panels</h3>
                                <a href="#" className="read-more">Read More <i className="fa-solid fa-arrow-right" /></a>
                            </div>
                        </div>
                        <div className="blog-item">
                            <div className="img-box">
                                <img src={grid05} alt="Solar Panels" />
                                <div className="date-tag">10 <br /> <span>Feb</span></div>
                            </div>
                            <div className="blog-text">
                                <div className="meta-data">
                                    <span><i className="far fa-user" /> By Admin</span>
                                    <span><i className="fa fa-tag" /> Cyber Security</span>
                                </div>
                                <h3 className="blog-title">Bill Gates Launches Clean Energy Panels</h3>
                                <a href="#" className="read-more">Read More <i className="fa-solid fa-arrow-right" /></a>
                            </div>
                        </div>
                        <div className="blog-item">
                            <div className="img-box">
                                <img src={grid02} alt="Engineers Rep" />
                                <div className="date-tag">20 <br /> <span>May</span></div>
                            </div>
                            <div className="blog-text">
                                <div className="meta-data">
                                    <span><i className="far fa-user" /> By Admin</span>
                                    <span><i className="fa fa-tag" /> UI/UX Design</span>
                                </div>
                                <h3 className="blog-title">Metal Roofing: The Best For Solar Panels</h3>
                                <a href="#" className="read-more">Read More <i className="fa-solid fa-arrow-right" /></a>
                            </div>
                        </div>
                        <div className="blog-item">
                            <div className="img-box">
                                <img src={grid03} alt="Solar Farm" />
                                <div className="date-tag">10 <br /> <span>Feb</span></div>
                            </div>
                            <div className="blog-text">
                                <div className="meta-data">
                                    <span><i className="far fa-user" /> By Admin</span>
                                    <span><i className="fa fa-tag" /> Cyber Security</span>
                                </div>
                                <h3 className="blog-title">Exploring The Latest Innovations In Solar</h3>
                                <a href="#" className="read-more">Read More <i className="fa-solid fa-arrow-right" /></a>
                            </div>
                        </div>
                        <div className="blog-item">
                            <div className="img-box">
                                <img src={grid04} alt="Blue Solar" />
                                <div className="date-tag">20 <br /> <span>May</span></div>
                            </div>
                            <div className="blog-text">
                                <div className="meta-data">
                                    <span><i className="far fa-user" /> By Admin</span>
                                    <span><i className="fa fa-tag" /> Cyber Security</span>
                                </div>
                                <h3 className="blog-title">Investing In A Sustainable Energy Future</h3>
                                <a href="#" className="read-more">Read More <i className="fa-solid fa-arrow-right" /></a>
                            </div>
                        </div>
                    </div>
                    <div className="pagination-wrapper">
                        <div className="p-node active">01</div>
                        <div className="p-node">02</div>
                        <div className="p-node">03</div>
                        <div className="p-node"><i className="fa fa-arrow-right" /></div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Bloggrid
