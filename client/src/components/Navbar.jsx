import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">🌿 EcoTips</Link>
      <Link to="/tips">Ver Tips</Link>
    </nav>
  );
}

export default Navbar;
