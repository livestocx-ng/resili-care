import React from 'react';
import './WhyChoose.css';
import { CheckCircle2 } from 'lucide-react';

const WhyChoose = () => {
    const benefits = [
        "Lower Emergency Department Load",
        "Reduced Readmissions",
        "Improved Patient Satisfaction",
        "Early Detection & Prevention",
        "Care Continuity Between Visits"
    ];

    return (
        <section className="why-choose section">
            <div className="container">
                <div className="choose-wrapper">
                    <div className="choose-header">
                        <h2 className="section-title">Why Healthcare Leaders Choose ResiliCare</h2>
                        <p className="section-subtitle">Delivering measurable value across the care continuum.</p>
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
