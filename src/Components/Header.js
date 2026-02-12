import React from 'react';
import { Link } from 'react-router-dom'; // Make sure to import Link for routing

function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <h1 className="title">Supermarket</h1>
        <div className="links">
          <Link to="/" className="nav-link">Dashboard</Link>
          <Link to="/item" className="nav-link">Home</Link>
          <Link to="/login" className="nav-link">Sign Out</Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
