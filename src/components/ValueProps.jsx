import React from 'react';
import { BrainCircuit, ShieldCheck, Stethoscope } from 'lucide-react';
import './ValueProps.css';

const ValueProps = () => {
    const props = [
        {
            icon: <BrainCircuit size={24} />,
            title: "Preventive AI Detection",
            desc: "vs. generic meditation apps. We identify early burnout indicators before they escalate."
        },
        {
            icon: <ShieldCheck size={24} />,
            title: "Healthcare-Specific Design",
            desc: "vs. generic HR tools. Built for high-pressure clinical environments and compliance."
        },
        {
            icon: <Stethoscope size={24} />,
            title: "Integrated Escalation Pathways",
            desc: "vs. therapy-only models. A full continuum from support to professional care."
        }
    ];

    return (
        <section className="value-props">
            <div className="container">
                <div className="props-header">
                    <h2>Competitive Differentiation</h2>
                </div>
                <div className="props-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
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
