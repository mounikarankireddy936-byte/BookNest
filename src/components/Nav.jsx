import React from "react";
import { Link } from "react-router-dom";
import "../styles/nav.css";

const Nav = ({ search, setSearch }) => {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        📚 BookNest
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/history">History</Link>
        <Link to="/poetry">Poetry</Link>
        <Link to="/comics">Comics</Link>
        <Link to="/bio">Biography</Link>
      </div>

      {/* Search Box */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Right Side Icons */}
      <div className="icons">
        <Link to="/cart">🛒</Link>

        <Link to="/">Login</Link>

        <Link to="/reg">
          <button>Register</button>
        </Link>
      </div>

    </nav>
  );
};

export default Nav;