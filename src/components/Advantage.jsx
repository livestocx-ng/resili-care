import React, { useState } from 'react';
import './Advantage.css';
import { User, Building2, Map } from 'lucide-react';
import advantageCareImg from '../assets/advantage-care.png';

const Advantage = () => {
    const [activeTab, setActiveTab] = useState('patients');

    const content = {
        patients: {
            title: "For Patients",
            icon: <User size={20} />,
            points: [
                "Stay safe and comfortable at home",
                "Lower risk of hospital-acquired infections",
                "Personalized care plans and alerts"
            ]
        },
        systems: {
            title: "For Healthcare Systems",
            icon: <Building2 size={20} />,
            points: [
                "Shorter ER wait times",
                "Fewer unnecessary admissions",
                "Better clinician workload management"
            ]
        },
        communities: {
            title: "For Rural Communities",
            icon: <Map size={20} />,
            points: [
                "Specialist access without travel",
                "Earlier interventions before emergencies happen",
                "Equal access to top-tier care"
            ]
        }
    };

    return (
        <section id="advantage" className="advantage section">
            <div className="container">
                <div className="advantage-layout">
                    <div className="advantage-sidebar">
                        <h2 className="section-title">The ResiliCare AI Advantage</h2>
                        <div className="tabs">
                            {Object.keys(content).map((key) => (
                                <button
                                    key={key}
                                    className={`tab-btn ${activeTab === key ? 'active' : ''}`}
                                    onClick={() => setActiveTab(key)}
                                >
                                    {content[key].icon}
                                    {content[key].title}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="advantage-content">
                        <div className="advantage-card">
                            <div className="card-image-container">
                                <img src={advantageCareImg} alt="Patient Comfort" />
                            </div>
                            <div className="card-text-content">
                                <h3>{content[activeTab].title}</h3>
                                <ul className="benefit-list">
                                    {content[activeTab].points.map((point, idx) => (
                                        <li key={idx}>
                                            <span className="check-icon">✓</span>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="card-decoration"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Advantage;
