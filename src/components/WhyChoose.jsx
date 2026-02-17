import React from 'react';
import './WhyChoose.css';
import { CheckCircle2 } from 'lucide-react';

const WhyChoose = () => {
    const benefits = [
        "Post-pandemic workforce instability",
        "NHS staffing shortages",
        "Regulatory pressure on employer responsibility",
        "Maturity of AI enabling real-time prevention",
        "Timely infrastructure response to structural crisis"
    ];

    return (
        <section className="why-choose section">
            <div className="container">
                <div className="choose-wrapper">
                    <div className="choose-header">
                        <h2 className="section-title">Why Now</h2>
                        <p className="section-subtitle">Addressing a structural workforce crisis with policy-aligned urgency.</p>
                    </div>

                    <div className="benefits-grid">
                        {benefits.map((benefit, idx) => (
                            <div key={idx} className="benefit-card">
                                <CheckCircle2 className="benefit-icon" size={24} />
                                <span>{benefit}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;
