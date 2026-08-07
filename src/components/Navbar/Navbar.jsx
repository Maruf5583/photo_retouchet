import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

// ============ SERVICES DROPDOWN DATA ============
// service id gulo Home.jsx-er services array-er sathe match kora,
// pore notun service add korle just ekhane ekta line add korle hobe
const servicesList = [
  { id: 'clipping-path', title: 'Clipping Path' },
  { id: 'background-removal', title: 'Background Removal' },
  { id: 'image-masking', title: 'Image Masking' },
  { id: 'ghost-mannequin', title: 'Ghost Mannequin' },
  { id: 'jewelry-retouching', title: 'Jewelry Retouching' },
  { id: 'ecommerce-photo', title: 'Ecommerce Photo Editing' },
  { id: 'product-photo', title: 'Product Photo Editing' },
];

// ============ MAIN NAV LINKS DATA ============
const navLinks = [
  { path: '/#about', label: 'About us' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/how-it-works', label: 'How it works' },
  { path: '/#pricing', label: 'Pricing' },
  { path: '/blog', label: 'Blog' },
  { path: '/contact', label: 'Contact us' },
];

const Navbar = () => {
  const location = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

 
  const isServicesActive = location.pathname.startsWith('/services');

  
  const isLinkActive = (path) => {
    if (path.includes('#')) {
      return `${location.pathname}${location.hash}` === path;
    }
    return location.pathname === path;
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setServicesOpen(false);
      }
    };

    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <header className="navbar-container">
      <div className="navbar-inner">
        {/* Brand Logo */}
        <div className="nav-logo">
          <Link to="/" className="logo-link">
            <img
              src="/assets/icons/logo.png"
              alt="Photo Retoucher Icon"
              className="logo-img"
            />
            <div className="logo-text-block">
              <span className="logo-text-blue">PHOTO</span>
              <span className="logo-text-dark">RETOUCHER</span>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="nav-menu">
          <div
            className="has-dropdown"
            ref={dropdownRef}
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              to="/services"
              className={`nav-item dropdown-trigger ${isServicesActive ? 'active' : ''}`}
            >
              Our Services
              <span className="arrow-down">▾</span>
            </Link>

            {servicesOpen && (
              <div className="dropdown-menu">
                {servicesList.map((service) => (
                  <Link
                    key={service.id}
                    to={`/services/${service.id}`}
                    className={`dropdown-link ${
                      location.pathname === `/services/${service.id}` ? 'active' : ''
                    }`}
                    onClick={() => setServicesOpen(false)}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-item ${isLinkActive(link.path) ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="nav-actions">
          <button className="search-btn" aria-label="Search">
            <img src="/assets/icons/search.svg" alt="Search" />
          </button>
          <Link to="/login" className="login-btn">Login</Link>
          <Link to="/register" className="get-started-btn">
            Get Started Free <span>→</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;