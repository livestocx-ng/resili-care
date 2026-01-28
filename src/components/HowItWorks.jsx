import React from 'react';
import './HowItWorks.css';
import { ClipboardCheck, Activity, Bell, LayoutDashboard } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            id: 1,
            title: "Patient Onboarding",
            desc: "Patients (especially seniors and rural residents) receive intuitive, age-friendly monitoring tools and app setup.",
            icon: <ClipboardCheck size={32} />
        },
        {
            id: 2,
            title: "Remote Monitoring",
            desc: "Wearables and home devices send vitals and symptom reports directly into ResiliCare’s secure AI platform.",
            icon: <Activity size={32} />
        },
        {
            id: 3,
            title: "AI-Driven Alerts",
            desc: "Predictive analytics detect risk early — notifying care teams before conditions worsen.",
            icon: <Bell size={32} />
        },
        {
            id: 4,
            title: "Clinician Dashboard",
            desc: "Care teams get actionable trends, risk scores, and alerts — seamlessly integrated for clinical decision support.",
            icon: <LayoutDashboard size={32} />
        }
    ];

    return (
        <section id="how-it-works" className="how-it-works section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">How ResiliCare AI Works</h2>
                    <p className="section-subtitle">A seamless flow from patient home to clinical team.</p>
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
