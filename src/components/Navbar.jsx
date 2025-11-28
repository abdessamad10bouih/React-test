import React from 'react'

const Navbar = () => {
  return (
    <nav>
      <div className="logo">
        <img src="./images/logo_nav.png" alt="logo" />
      </div>
      <input type="checkbox" id="menu-toggle" />
      <label htmlFor="menu-toggle" className="hamburger"> ☰ </label>
      <ul>
        <li className="active">Home</li>
        <li>Destination</li>
        <li>Travel Packages</li>
        <li>Contact Us</li>
      </ul>
      <div className="btns">
        <button className="main-btn">Book Now</button>
      </div>
    </nav>
  )
}

export default Navbar