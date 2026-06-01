import React from 'react'

function Breadcrumbs(props) {
  return (
    <div>
       <section className="breadcrumb">
        <div className="side-design left-img"></div>
        <div className="side-design right-img"></div>

        <div className="container">
          <div className="breadcrumb-text">
            <h1>{props.title}</h1>

            <nav className="breadcrumb-nav">
              <a href="/">Home</a>
              <span>›</span>
              <span>{props.title}</span>
            </nav>
          </div>
          </div>
      </section>
    </div>
  )
}

export default Breadcrumbs
