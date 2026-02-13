import React from 'react';
import './WhyHealthcare.css';
import { AlertCircle, Clock, Users, MapPin } from 'lucide-react';
import whyCanadaImg from '../assets/why-canada.png';

const WhyHealthcare = () => {
    const issues = [
        {
            icon: <Clock size={20} />,
            text: "Long ER wait times and overwhelmed staff"
        },
        {
            icon: <AlertCircle size={20} />,
            text: "Overcrowding where patients are treated in corridors"
        },
        {
            icon: <Users size={20} />,
            text: "An aging population with complex chronic needs"
        },
        {
            icon: <MapPin size={20} />,
            text: "Limited access to care in remote and underserved regions"
        }
    ];

    return (
        <section className="why-healthcare section">
            <div className="container">
                <div className="why-grid">
                    <div className="why-content">
                        <span className="section-label">The Healthcare Crisis</span>
                        <h2 className="section-title">Why Healthcare Needs ResiliCare AI</h2>
                        <p className="section-intro">
                            Modern healthcare systems are struggling. Preventable hospitalizations, delayed care, and huge economic burdens are the result.
                        </p>

                        <div className="issue-list">
                            {issues.map((issue, idx) => (
                                <div key={idx} className="issue-item">
                                    <div className="issue-icon">{issue.icon}</div>
                                    <span className="issue-text">{issue.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="why-solution">
                        <div className="image-wrapper">
                            <img src={whyCanadaImg} alt="Hospital at Home" className="why-image" />
                        </div>
                        <div className="solution-card">
                            <h3>The ResiliCare Solution</h3>
                            <p>
                                We bring hospital grade care into the comfort of home, so patients get timely care and hospitals regain capacity.
                            </p>
                            <div className="solution-stats">
                                <div className="stat-circle">
                                    <strong>90%</strong>
                                    <span>Patient Satisfaction</span>
                                </div>
                                <div className="stat-circle">
                                    <strong>30%</strong>
                                    <span>Less Cost</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyHealthcare;
