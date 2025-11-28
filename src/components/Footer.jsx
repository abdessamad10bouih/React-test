import React from 'react'

const Footer = () => {
    return (
        <footer>
            <div className="contact-infos">
                <h3>Contact Info</h3>
                <div className="contact-links">
                    <a href="#support"> Support </a>
                    <a href="#Company"> Company </a>
                    <a href="#privacy-policy"> Privacy Policy </a>
                </div>
            </div>
            <div className="adresse">
                <h2>📍 123 Travel Lane, Adventure City, AC 12345</h2>
                <h2>☎️ +1 234 567 8901</h2>
            </div>
            <div className="newsletter">
                <div className="newsletter-content">
                    <h1>Newsletter Signup</h1>
                    <h3>Subscribe to our newsletter for the latest updates! 567 8901</h3>
                    <input type="text" placeholder="Email" />
                </div>
                <div className="newsletter-logo">
                    <img src="./images/logo_nav.png" alt="logo" />
                    <div className="social-icons">
                        <i className="fa-brands fa-instagram fa-2xl" style={{ color: "#ffffff" }}></i>
                        <i className="fa-brands fa-facebook fa-2xl" style={{ color: "#ffffff" }}></i>
                        <i className="fa-brands fa-threads fa-2xl" style={{ color: "#ffffff" }}></i>
                        <i className="fa-brands fa-x-twitter fa-2xl" style={{ color: "#ffffff" }}></i>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer