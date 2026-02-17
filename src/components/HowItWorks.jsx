import React from 'react';
import './HowItWorks.css';
import { Flag, Globe, MapPin, Users } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            id: 1,
            title: "UK NHS Pilots",
            desc: "Initial deployment and regulatory compliance within the UK healthcare system.",
            icon: <Flag size={32} />
        },
        {
            id: 2,
            title: "EU Expansion",
            desc: "Scaling to Germany and the Nordics, adhering to EU data standards.",
            icon: <MapPin size={32} />
        },
        {
            id: 3,
            title: "North America",
            desc: "Expansion into US & Canada markets, targeting large healthcare providers.",
            icon: <Users size={32} />
        },
        {
            id: 4,
            title: "APAC Region",
            desc: "Australia, Singapore, and Japan. AI supporting 70+ languages for global reach.",
            icon: <Globe size={32} />
        }
    ];

    return (
        <section id="how-it-works" className="how-it-works section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Designed for International Health Systems</h2>
                    <p className="section-subtitle">
                        Global Digital Mental Health Market: $74B (2026) → $129B (2034).
                    </p>
                </div>

                <div className="steps-container">
                    <div className="steps-line"></div>
                    <div className="steps-grid">
                        {steps.map((step, index) => (
                            <div key={index} className="step-card">
                                <div className="step-number">{step.id}</div>
                                <div className="step-icon-wrapper">
                                    {step.icon}
                                </div>
                                <h3>{step.title}</h3>
                                <p>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
