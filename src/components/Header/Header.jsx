import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="navbar">
      <div className="container">
        <div className="logo">
          <img
            src="https://themewagon.github.io/sungo/img/logo/black-logo.svg"
            alt="logo"
          />
        </div>

        <nav className="menu">
          <ul className="nav-links">
            <li><Link to="/" className="active">Home</Link></li>
            <li><Link to="/About">About</Link></li>

            <li className="has-dropdown">
              <Link to="/services">Services <i className="fas fa-chevron-down"></i></Link>
              <ul className="dropdown">
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/Servicesdetails">Services Details</Link></li>
              </ul>
            </li>

            <li className="has-dropdown">
              <Link to="/Project">Pages <i className="fas fa-chevron-down"></i></Link>
              <ul className="dropdown">
                <li><Link to="/Project">Project</Link></li>
                <li><Link to="/Project404">404 Page</Link></li>
              </ul>
            </li>

            <li className="has-dropdown">
              <Link to="/Bloggrid">Blog <i className="fas fa-chevron-down"></i></Link>
              <ul className="dropdown">
                <li><Link to="/Bloggrid">Blog Grid</Link></li>
                
                <li><Link to="/Blogdetails">Blog Details</Link></li>
              </ul>
            </li>

            <li><Link to="/Contact">Contact</Link></li>
          </ul>
        </nav>

        <div className="btn">
          <Link to="#">
            Get A Quote <i className="fa-solid fa-angle-right"></i>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
