import React from 'react';
import { Activity, Home, TrendingUp, Users } from 'lucide-react';
import './ValueProps.css';

const ValueProps = () => {
    const props = [
        {
            icon: <Activity size={24} />,
            title: "Reduce ER Visits",
            desc: "Prevent unnecessary hospitalizations with early risk detection."
        },
        {
            icon: <Home size={24} />,
            title: "Home-Based Care",
            desc: "Improve patient comfort and outcomes in their own environment."
        },
        {
            icon: <Users size={24} />,
            title: "Senior Monitoring",
            desc: "Remote oversight for seniors and rural patients using AI insights."
        },
        {
            icon: <TrendingUp size={24} />,
            title: "Expand Capacity",
            desc: "Strengthen healthcare system capacity without adding headcount."
        }
    ];

    return (
        <section className="value-props">
            <div className="container">
                <div className="props-header">
                    <h2>ResiliCare AI helps health systems:</h2>
                </div>
                <div className="props-grid">
                    {props.map((item, index) => (
                        <div key={index} className="prop-card">
                            <div className="prop-icon-wrapper">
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

export default ValueProps;
