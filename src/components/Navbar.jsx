import React from "react";
import './Navbar.css'
import { FaSearch, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import Signup from "./Signup";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <div>
   
      <div className="top-bar" style={{textAlign:'center'}}>
        <p >

          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          <a href="#">ShopNow</a>
        </p>
        <div className="lang">
          <span>English</span>
          <span>▼</span>
        </div>
      </div>

      <nav className="navbar">
        <div className="logo">Exclusive</div>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/signup">Sign Up</Link></li>
        </ul>

        <div className="nav-icons">
          <div className="search-box">
            <input type="text" placeholder="What are you looking for?" />
            <FaSearch className="icon" />
          </div>
          <FaRegHeart className="icon" />
          <FaShoppingCart className="icon" />
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
