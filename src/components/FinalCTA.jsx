import React from 'react';
import './FinalCTA.css';

const FinalCTA = () => {
    return (
        <section className="final-cta section">
            <div className="container">
                <div className="cta-box">
                    <h2>Ready to transform care?</h2>
                    <p>Request a demo, Partner with us, or Contact our team today.</p>
                    <div className="cta-buttons">
                        <button className="btn btn-primary btn-lg">Request a Demo</button>
                        <button className="btn btn-outline btn-lg cta-outline">Contact Sales</button>
                    </div>

                    <div className="newsletter-box">
                        <span>Keep up with ResiliCare AI</span>
                        <div className="input-group">
                            <input type="email" placeholder="Enter your email" />
                            <button>Subscribe</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
