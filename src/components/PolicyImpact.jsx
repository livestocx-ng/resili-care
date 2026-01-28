import React from 'react';
import './PolicyImpact.css';

const PolicyImpact = () => {
    return (
        <section className="policy-impact section">
            <div className="container policy-container">
                <div className="policy-content">
                    <h2 className="policy-title">Policy Impact</h2>
                    <p className="policy-text">
                        Supports provincial strategies to reduce costs and keep patients at home longer, aligning with Canadian health policy goals like virtual wards and hospital-at-home paradigms.
                    </p>
                </div>
                <div className="policy-decoration">
                    <div className="policy-badge">Virtual Wards</div>
                    <div className="policy-badge">Hospital-at-Home</div>
                    <div className="policy-badge">Cost Reduction</div>
                </div>
            </div>
        </section>
    );
};

export default PolicyImpact;
