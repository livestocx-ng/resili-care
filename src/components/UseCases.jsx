import React from 'react';
import './UseCases.css';
import { Building, Stethoscope, Heart } from 'lucide-react';
import useCasesClinicianImg from '../assets/use-cases-clinician.png';

const UseCases = () => {
    const cases = [
        {
            icon: <Building size={32} />,
            title: "Hospitals & Health Authorities",
            items: [
                "Integrates with existing EMRs",
                "Supports regulatory compliance",
                "Enables population health monitoring"
            ]
        },
        {
            icon: <Stethoscope size={32} />,
            title: "Primary Care & Specialists",
            items: [
                "Daily vitals and symptom surveillance",
                "AI risk scoring",
                "Alerts based on trends, not just thresholds"
            ]
        },
        {
            icon: <Heart size={32} />,
            title: "Patients & Families",
            items: [
                "Easy setup and engagement tools",
                "Real-time guided care",
                "Peace of mind and connection back to the care team"
            ]
        }
    ];

    return (
        <section className="use-cases section">
            <div className="container">
                <div className="use-cases-header">
                    <div className="header-content">
                        <h2 className="section-title">Use Cases</h2>
                        <p className="section-subtitle">
                            Empowering every stakeholder in the healthcare ecosystem with real-time data and actionable insights.
                        </p>
                    </div>
                    <div className="header-image-wrapper">
                        <img src={useCasesClinicianImg} alt="Clinician with Tablet" className="header-image" />
                    </div>
                </div>
                <div className="cases-grid">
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
