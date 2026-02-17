import React from 'react';
import './PolicyImpact.css';

const PolicyImpact = () => {
    return (
        <section className="policy-impact section">
            <div className="container policy-container">
                <div className="policy-content">
                    <h2 className="policy-title">Sustainable & Scalable Deployment Model</h2>
                    <div className="policy-text">
                        <p style={{ marginBottom: '1rem' }}><strong>UK Corporate Wellness Market:</strong> £1.8B (2025) → £5.1B (2033).</p>
                        <p style={{ marginBottom: '1rem' }}><strong>Target Priority Segment:</strong> NHS & Healthcare Systems (1.3M employees). Replacing a single nurse can cost £30K+.</p>
                        <p><strong>Revenue Model:</strong> B2B SaaS (£8–£15 per employee/month). Tiered deployment for public, private, and enterprise systems.</p>
                    </div>
                </div>
                <div className="policy-decoration">
                    <div className="policy-badge">B2B SaaS</div>
                    <div className="policy-badge">Tiered Deployment</div>
                    <div className="policy-badge">ROI Focused</div>
                </div>
            </div>
        </section>
    );
};

export default PolicyImpact;
