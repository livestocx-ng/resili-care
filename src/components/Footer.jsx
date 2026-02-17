import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>ResiliCare AI</h3>
                        <p>Digital Resilience Infrastructure</p>
                    </div>
                    <div className="footer-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                        <a href="mailto:info@medexer.com.ng">Contact Support</a>
                    </div>
                    <div className="footer-social" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                        <span>info@medexer.com.ng</span>
                        <span>+234-701-329-8015</span>
                        <a href="https://resilicare.medexer.com.ng" style={{ color: 'inherit', textDecoration: 'none' }}>resilicare.medexer.com.ng</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 Medexer. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
