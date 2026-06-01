import React from 'react'

import "./blogdetails.css"
import newspost4 from "../assets/img/newspost4.png";
import newspost5 from "../assets/img/newspost5.png";
import newspost6 from "../assets/img/newspost6.png";
import newscomment1 from "../assets/img/newscomment1.png";
import newscomment2 from "../assets/img/newscomment2.png";
import newspp3 from "../assets/img/newspp3.png";
import newspp4 from "../assets/img/newspp4.png";
import newspp5 from "../assets/img/newspp5.png";
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';

function Blogdetails() {
    return (
        <div>
            <BlogDetailsContact/>
        </div>
    )
}
function BlogDetailsContact(){
    return(
        <>
            <Breadcrumbs title="Blog Details"/>
            <Wrapper/>
        </>
    )
}

function Wrapper(){
    return(
        <>
        {/* wrapper starts */}
            <div className="sungo-wrapper">
                <div className="container">
                    <div className="main-row">
                        <div className="content-left">
                            <div className="post-detail-box">
                                <div className="featured-img">
                                    <img src={newspost4} alt="Solar" />
                                </div>
                                <div className="post-info">
                                    <div className="meta-data">
                                        <span><i className="far fa-user" /> By Admin</span>
                                        <span><i className="far fa-calendar-alt" /> 18 Dec, 2025</span>
                                        <span><i className="fa fa-tag" /> IT Services</span>
                                    </div>
                                    <hr />
                                    <h2 className="main-heading">5 Energy Innovations Revolution</h2>
                                    <p className="para">Consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et
                                        dolore of magna aliqua. Ut enim ad minim veniam, made of owl the quis nostrud
                                        exercitation ullamco laboris nisi ut aliquip ex ea dolor commodo consequat. Duis aute
                                        irure and dolor in reprehenderit.</p>
                                    <p className="para">The is ipsum dolor sit amet consectetur adipiscing elit. Fusce eleifend
                                        porta arcu In hac
                                        habitasse the is platea augue thelorem turpoi dictumst. In lacus libero faucibus at
                                        malesuada sagittis placerat eros sed istincidunt augue ac ante rutrum sed the is sodales
                                        augue consequat.</p>
                                    <p className="para">Nulla facilisi. Vestibulum tristique sem in eros eleifend imperdiet. Donec
                                        quis convallis
                                        neque. In id lacus pulvinar lacus, eget vulputate lectus. Ut viverra bibendum lorem, at
                                        tempus nibh mattis in. Sed a massa eget lacus consequat auctor.
                                    </p>
                                    <div className="quote-box">
                                        <p>Pellentesque sollicitudin congue dolor non aliquam. Morbi volutpat, nisi vel
                                            ultricies urnacondimentum, sapien neque lobortis tortor, quis efficitur mi <br />
                                            ipsum eu
                                            metus. Praesent eleifend orci sit amet est vehicula.</p>
                                        <span className="quote-icon"><i className="fa fa-quote-right" /></span>
                                    </div>
                                    <p className="paragraph">Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi.
                                        Aliquam in
                                        hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur,
                                        ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum
                                        auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at
                                        maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque
                                        sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros.</p>
                                </div>
                                <div className="image-grid">
                                    <div className="img-wrapper">
                                        <img src={newspost5} alt="Solar and Wind Energy" />
                                    </div>
                                    <div className="img-wrapper">
                                        <img src={newspost6} alt="Person with Solar Panel" />
                                    </div>
                                </div>
                                <div className="text-section">
                                    <p>
                                        Consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore of
                                        magna aliqua. Ut enim ad minim veniam, made of owl the quis nostrud exercitation ullamco
                                        laboris nisi ut aliquip ex ea dolor commodo consequat. Duis aute irure and dolor in
                                        reprehenderit.Consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore
                                        et dolore of magna aliqua. Ut enim ad minim veniam, made of owl the quis nostrud
                                        exercitation ullamco laboris nisi ut aliquip ex ea dolor commodo consequat. Duis aute
                                        irure and dolor in reprehenderit.
                                    </p>
                                </div>
                                <div className="post-footer">
                                    <div className="categories">
                                        <span>News</span>
                                        <span>Business</span>
                                        <span>Marketing</span>
                                    </div>
                                    <div className="share-icons">
                                        <strong>Share:</strong>
                                        <a href="#"><i className="fab fa-facebook-f" /></a>
                                        <a href="#"><i className="fab fa-x-twitter" /></a>
                                        <a href="#"><i className="fab fa-linkedin-in" /></a>
                                    </div>
                                </div>
                            </div>
                            <div className="comments-container">
                                <h2 className="comments-title">2 Comments</h2>
                                <div className="comment-card">
                                    <div className="user-avatar">
                                        <img src={newscomment1} alt="Albert Flores" />
                                    </div>
                                    <div className="comment-content">
                                        <div className="comment-header">
                                            <div>
                                                <h4 className="user-name">Albert Flores</h4>
                                                <p className="comment-date">March 20, 2025 at 2:37 pm</p>
                                            </div>
                                            <div className="star-rating">
                                                <span>★★★★★</span>
                                            </div>
                                        </div>
                                        <p className="comment-text">
                                            Neque porro est qui dolorem ipsum quia quaed inventor veritatis et quasi architecto
                                            var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply
                                            dummy
                                        </p>
                                        <a href="#" className="reply-btn">Reply</a>
                                    </div>
                                </div>
                                <hr className="divider" />
                                <div className="comment-card">
                                    <div className="user-avatar">
                                        <img src={newscomment2} alt="Alex Flores" />
                                    </div>
                                    <div className="comment-content">
                                        <div className="comment-header">
                                            <div>
                                                <h4 className="user-name">Alex Flores</h4>
                                                <p className="comment-date">March 20, 2025 at 2:37 pm</p>
                                            </div>
                                            <div className="star-rating">
                                                <span>★★★★★</span>
                                            </div>
                                        </div>
                                        <p className="comment-text">
                                            Neque porro est qui dolorem ipsum quia quaed inventor veritatis et quasi architecto
                                            var sed efficitur turpis gilla sed sit amet finibus eros. Lorem Ipsum is simply
                                            dummy
                                        </p>
                                        <a href="#" className="reply-btn">Reply</a>
                                    </div>
                                </div>
                                <hr className="divider" />
                            </div>
                            <div className="comment-form">
                                <h2 className="section-title">Leave A Comments</h2>
                                <div className="input-row">
                                    <input type="text" placeholder="Your Name" />
                                    <input type="email" placeholder="Your Email" />
                                </div>
                                <textarea placeholder="Write Message" defaultValue={""} />
                                <button className="submit-btn">Post Comment <i className="fa fa-arrow-right" /></button>
                            </div>
                        </div>
                        <aside className="sidebar-right">
                            <div className="widget">
                                <h4 className="widget-title">Search</h4>
                                <div className="search-bar">
                                    <input type="text" placeholder="Search here" />
                                    <button><i className="fa fa-search" /></button>
                                </div>
                            </div>
                            <div className="widget">
                                <h4 className="widget-title">Categories</h4>
                                <ul className="cat-list">
                                    <li>Database Security <span>(8)</span></li>
                                    <li>IT Consultancy <span>(11)</span></li>
                                    <li className="active">App Development <span>(12)</span></li>
                                    <li>UI/UX Design <span>(18)</span></li>
                                    <li>Cyber Security <span>(7)</span></li>
                                </ul>
                            </div>
                            <div className="widget recent-post-widget">
                                <h4 className="widget-title">Recent Post</h4>
                                <div className="rp-item">
                                    <img src={newspp3} alt="p1" />
                                    <div className="rp-info">
                                        <span><i className="far fa-calendar-alt" /> 18 Dec, 2025</span>
                                        <h6><a href="#">Colgate-Palmolive Renews With Morz In Malaysia Soon</a></h6>
                                    </div>
                                </div>
                                <div className="rp-item">
                                    <img src={newspp4} alt="p2" />
                                    <div className="rp-info">
                                        <span><i className="far fa-calendar-alt" /> 18 Dec, 2025</span>
                                        <h6><a href="#">Bill Gates Launches Clean Energy Investment Fund</a></h6>
                                    </div>
                                </div>
                                <div className="rp-item">
                                    <img src={newspp5} alt="p2" />
                                    <div className="rp-info">
                                        <span><i className="far fa-calendar-alt" /> 18 Dec, 2025</span>
                                        <h6><a href="#">Bill Gates Launches Clean Energy Investment Fund</a></h6>
                                    </div>
                                </div>
                            </div>
                            <div className="widget">
                                <h4 className="widget-title">Tags</h4>
                                <div className="tags-container">
                                    <a href="#">Uncategorized</a>
                                    <a href="#">Construction</a>
                                    <a href="#">Projects</a>
                                    <a href="#">Expansion</a>
                                    <a href="#">Design</a>
                                    <a href="#">Corporat</a>
                                    <a href="#">Branding</a>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
            {/* wrapper ends */}
        </>
    )
}
export default Blogdetails
