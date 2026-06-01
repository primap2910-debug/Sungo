import './Services.css';


import shapeBg from "../assets/img/Services-shape-bg.png";
import icon1 from "../assets/img/s-icon-1.svg";
import icon2 from "../assets/img/s-icon-2.svg";
import icon3 from "../assets/img/s-icon-3.svg";
import icon4 from "../assets/img/s-icon-4.svg";
import icon10 from "../assets/img/s-icon-10.svg";
import icon11 from "../assets/img/s-icon-11.svg";
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';

function Services() {
    return (
        <>
            <ServiceContact/>
        </>
    );
}
function ServiceContact() {
    return (
        <>
            <Breadcrumbs title="Services" />
            <Container/>
        </>
    )
}

function Container() {
    return (
        <>
            <section className="services-section">
                <div className="services-container">
                    <span className="sub-title">Services We Offer</span>
                    <h1 className="main-title">Provide Comprehensive Ecological <br /> Service</h1>
                </div>
                <div className="cards-container">
                    <div className="card">
                        <div className="icon-wrapper">
                            <img src={shapeBg} className="bg-blob blue-blob" alt="bg" />
                            <img src={icon1} className="service-page-icon" alt="icon" />
                        </div>
                        <div className="card-content">
                            <h3>Weed Extraction</h3>
                            <p>For your car we will do everything advice repairs</p>
                            <div className="read-more-wrapper">
                                <a href="#" className="read-more">Read More &rarr;</a>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="icon-wrapper">
                            <img src={shapeBg} className="bg-blob blue-blob" alt="bg" />
                            <img src={icon2} className="service-page-icon" alt="icon" />
                        </div>
                        <div className="card-content">
                            <h3>Pristine Garden</h3>
                            <p>For your car we will do everything advice repairs</p>
                            <div className="read-more-wrapper">
                                <a href="#" className="read-more">Read More &rarr;</a>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="icon-wrapper">
                            <img src={shapeBg} className="bg-blob blue-blob" alt="bg" />
                            <img src={icon3} className="service-page-icon" alt="icon" />
                        </div>
                        <div className="card-content">
                            <h3>Garden Renewal</h3>
                            <p>For your car we will do everything advice repairs</p>
                            <div className="read-more-wrapper">
                                <a href="#" className="read-more">Read More &rarr;</a>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="icon-wrapper">
                            <img src={shapeBg} className="bg-blob blue-blob" alt="bg" />
                            <img src={icon4} className="service-page-icon" alt="icon" />
                        </div>
                        <div className="card-content">
                            <h3>SolarEdge Services</h3>
                            <p>For your car we will do everything advice repairs</p>
                            <div className="read-more-wrapper">
                                <a href="#" className="read-more">Read More &rarr;</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="cards-containers">
                    <div className="card">
                        <div className="icon-wrapper">
                            <img src={shapeBg} className="bg-blob blue-blob" alt="bg" />
                            <img src={icon10} className="service-page-icon" alt="icon" />
                        </div>
                        <div className="card-content">
                            <h3>Weed Extraction</h3>
                            <p>For your car we will do everything advice repairs</p>
                            <div className="read-more-wrapper">
                                <a href="#" className="read-more">Read More &rarr;</a>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="icon-wrapper">
                            <img src={shapeBg} className="bg-blob blue-blob" alt="bg" />
                            <img src={icon11} className="service-page-icon" alt="icon" />
                        </div>
                        <div className="card-content">
                            <h3>Pristine Garden</h3>
                            <p>For your car we will do everything advice repairs</p>
                            <div className="read-more-wrapper">
                                <a href="#" className="read-more">Read More &rarr;</a>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="icon-wrapper">
                            <img src={shapeBg} className="bg-blob blue-blob" alt="bg" />
                            <img src={icon1} className="service-page-icon" alt="icon" />
                        </div>
                        <div className="card-content">
                            <h3>Garden Renewal</h3>
                            <p>For your car we will do everything advice repairs</p>
                            <div className="read-more-wrapper">
                                <a href="#" className="read-more">Read More &rarr;</a>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="icon-wrapper">
                            <img src={shapeBg} className="bg-blob blue-blob" alt="bg" />
                            <img src={icon2} className="service-page-icon" alt="icon" />
                        </div>
                        <div className="card-content">
                            <h3>SolarEdge Services</h3>
                            <p>For your car we will do everything advice repairs</p>
                            <div className="read-more-wrapper">
                                <a href="#" className="read-more">Read More &rarr;</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Services;