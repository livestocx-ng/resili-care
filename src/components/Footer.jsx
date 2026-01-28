import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>ResiliCare AI</h3>
                        <p>Hospital-at-Home Care for Canada</p>
                    </div>
                    <div className="footer-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="#">Contact Support</a>
                    </div>
                    <div className="footer-social">
                        <span>contact@resilicareai.com</span>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 ResiliCare AI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
