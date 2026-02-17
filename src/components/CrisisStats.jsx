import React from 'react';
import './ValueProps.css'; // Reusing ValueProps styles for consistency
import { AlertCircle, TrendingUp, Activity } from 'lucide-react';

const CrisisStats = () => {
    const stats = [
        {
            icon: <Activity size={24} />,
            title: "91% High Stress",
            desc: "Of UK workers experienced high or extreme stress levels in the past year."
        },
        {
            icon: <TrendingUp size={24} />,
            title: "£56B Annual Cost",
            desc: "To UK employers from work-related stress and productivity loss."
        },
        {
            icon: <AlertCircle size={24} />,
            title: "49% NHS Burnout",
            desc: "Of NHS staff report burnout symptoms, impacting patient care."
        }
    ];

    return (
        <section className="value-props" style={{ backgroundColor: '#fff', paddingTop: '4rem', paddingBottom: '4rem' }}>
            <div className="container">
                <div className="props-header">
                    <h2>The Burnout Emergency in the UK</h2>
                    <p className="section-subtitle" style={{ maxWidth: '800px', margin: '1rem auto 3rem', color: '#4b5563' }}>
                        Despite widespread awareness campaigns (71% employer participation), current approaches remain reactive, generic, and disconnected.
                        This creates a widening prevention gap, escalating absenteeism, attrition, and strain on national healthcare systems.
                        Burnout is no longer an individual issue; it is a systemic workforce resilience failure.
                    </p>
                </div>
                <div className="props-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                    {stats.map((item, index) => (
                        <div key={index} className="prop-card">
                            <div className="prop-icon-wrapper" style={{ color: '#ef4444', backgroundColor: '#fee2e2' }}>
                                {item.icon}
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CrisisStats;
