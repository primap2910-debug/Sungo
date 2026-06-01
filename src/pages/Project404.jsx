import React from 'react'

import "./Project404.css";
import Breadcrumbs from '../components/Breadcrumbs/Breadcrumbs';
function Project404() {
    return (
        <div>
            <ProjectContact/>
        </div>
    )
}
function ProjectContact() {
    return (
        <>
            <Breadcrumbs title="404 Page" />
            <Error/>
        </>
    )
}

function Error() {
    return (
        <>
            <section className="error-section">
                <div className="error-container">
                    <div className="illustration">
                        <img src="/imgs/project404.png" alt="Error Illustration" />
                    </div>
                    <div className="error-content">
                        <h1>Whoops! This Page Got Lost <br /> In Converstion</h1>
                        <a href="#" className="btn-hover-split">
                            <span>Go Back Home →</span>
                        </a>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Project404
