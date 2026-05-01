import React, { useState, useRef } from 'react';
import './Header.css';
import { Link } from 'react-router-dom';
import TacoButton from './TacoButton';
import { createPortal } from "react-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });

  const moreRef = useRef(null);
  const timeoutRef = useRef(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  // ✅ Handle hover enter
  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);

    const rect = moreRef.current.getBoundingClientRect();

    setDropdownPos({
      top: rect.bottom + window.scrollY,
      left: rect.right - 180 // adjust if needed
    });

    setIsMoreOpen(true);
  };

  // ✅ Handle hover leave (with delay)
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsMoreOpen(false);
    }, 200);
  };

  return (
    <header className="nav-header">

      {/* Mobile Hamburger */}
      <div className="nav-column mobile-only">
        <button className="nav-hamburger" onClick={toggleMenu}>
          <span className="nav-bar"></span>
          <span className="nav-bar"></span>
          <span className="nav-bar"></span>
        </button>
      </div>

      {/* Logo */}
      <div className="nav-column logo-container">
        <Link to={"/"}>
          <img src="/logo.png" alt="Taco Pros" className="nav-logo" />
        </Link>
      </div>

      {/* Desktop Nav */}
      <nav className="desktop-nav">
        <Link to="/" className="desktop-link">HOME</Link>
        <Link to="/our-story" className="desktop-link">OUR STORY</Link>
        <Link to="/menu" className="desktop-link">OUR MENU</Link>
        <Link to="/catering" className="desktop-link">CATERING MENU</Link>
        <Link to="/rewards" className="desktop-link">REWARDS</Link>

        {/* Dropdown */}
        <div
          className="dropdown"
          ref={moreRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <span className="desktop-link">MORE ▾</span>
        </div>
      </nav>

      {/* CTA Button */}
      <div className="nav-column right">
        <TacoButton
          text="ORDER online"
          width={window.innerWidth < 768 ? "107px" : "191px"}
          height={window.innerWidth < 768 ? "51px" : "57px"}
          fontSize={window.innerWidth < 768 ? "16px" : "24px"}
          styleType="1"
        />
      </div>

      {/* ✅ PORTAL DROPDOWN */}
      {isMoreOpen &&
        createPortal(
          <div
            className="dropdown-content"
            style={{
              position: "absolute",
              top: dropdownPos.top,
              left: dropdownPos.left
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Link to="/hiring">HIRING</Link>
            <Link to="/franchising">FRANCHISING</Link>
            <Link to="/locations">LOCATIONS</Link>
            <Link to="/contact">CONTACT</Link>
            <Link to="/news">NEWS</Link>
          </div>,
          document.body
        )}

      {/* Mobile Drawer */}
      <div
        className={`nav-overlay ${isOpen ? 'nav-active' : ''}`}
        onClick={toggleMenu}
      ></div>

      <aside className={`nav-drawer ${isOpen ? 'nav-open' : ''}`}>
        <button className="nav-close" onClick={toggleMenu}>&times;</button>

        <nav className="nav-menu">
          <Link to="/" className="nav-link" onClick={toggleMenu}>Home</Link>
          <Link to="/menu" className="nav-link" onClick={toggleMenu}>Menu</Link>
          <Link to="/catering" className="nav-link" onClick={toggleMenu}>Catering</Link>
          <Link to="/hiring" className="nav-link" onClick={toggleMenu}>Hiring</Link>
          <Link to="/franchising" className="nav-link" onClick={toggleMenu}>Franchising</Link>
          <Link to="/locations" className="nav-link" onClick={toggleMenu}>Locations</Link>
          <Link to="/our-story" className="nav-link" onClick={toggleMenu}>Our Story</Link>
          <Link to="/contact" className="nav-link" onClick={toggleMenu}>Contact</Link>
          <Link to="/news" className="nav-link">News</Link>
          <Link to="/rewards" className="nav-link">REWARDS</Link>
        </nav>
      </aside>

    </header>
  );
};

export default Header;