import React from 'react';
import './UseCases.css';
import { Building2, HeartPulse } from 'lucide-react';

const UseCases = () => {
    const cases = [
        {
            icon: <HeartPulse size={32} />,
            title: "NHS & Healthcare Systems",
            items: [
                "Supporting 1.3M NHS employees",
                "Reducing the £30K+ cost per nurse replacement",
                "Preventive retention offering strong ROI"
            ]
        },
        {
            icon: <Building2 size={32} />,
            title: "High-Stress Corporates",
            items: [
                "Financial services, legal, and consulting",
                "Aligning ESG with employee well-being",
                "Driving productivity and retention"
            ]
        }
    ];

    return (
        <section className="use-cases section">
            <div className="container">
                <div className="use-cases-header">
                    <div className="header-content">
                        <h2 className="section-title">Target Priority Segment</h2>
                        <p className="section-subtitle">
                            Tailored solutions for healthcare providers and high-performance organizations.
                        </p>
                    </div>
                </div>
                <div className="cases-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                    {cases.map((item, index) => (
                        <div key={index} className="case-card">
                            <div className="case-icon">{item.icon}</div>
                            <h3>{item.title}</h3>
                            <ul>
                                {item.items.map((li, idx) => (
                                    <li key={idx}>{li}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UseCases;
