import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle}>Home</Link>
      <Link to="/register" style={linkStyle}>Register</Link>
      <Link to="/login" style={linkStyle}>Login</Link>
      <Link to="/contact" style={linkStyle}>Contact</Link>
      <Link to="/about" style={linkStyle}>About</Link>
    </nav>
  );
}

const navStyle = {
  backgroundColor: "#333",
  padding: "15px"
};

const linkStyle = {
  color: "white",
  marginRight: "20px",
  textDecoration: "none"
};

export default Navbar;