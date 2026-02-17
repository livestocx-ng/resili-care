import './Advantage.css';
import { Activity, MessageSquare, Users, Video, BarChart2 } from 'lucide-react';

const Advantage = () => {
    const features = [
        {
            icon: <Activity size={24} />,
            title: "Personalized Diagnostics",
            desc: "Real-time monitoring of stress, sleep, and emotional patterns. AI identifies burnout indicators enabling preventive intervention."
        },
        {
            icon: <Users size={24} />,
            title: "Peer Support Networks",
            desc: "Anonymous professional communities that reduce isolation and promote psychological safety within high-pressure environments."
        },
        {
            icon: <MessageSquare size={24} />,
            title: "One-Minute AI Coaching",
            desc: "Gemini-powered cognitive behavioral micro-interventions delivered in 60-second sessions, ensuring accessibility."
        },
        {
            icon: <BarChart2 size={24} />,
            title: "Manager Dashboards",
            desc: "Aggregated, anonymized team-level insights allowing early detection of systemic stressors and organizational strategies."
        },
        {
            icon: <Video size={24} />,
            title: "Integrated Telehealth",
            desc: "Escalation pathways to licensed mental health professionals when higher-level support is required."
        }
    ];

    return (
        <section id="advantage" className="advantage section">
            <div className="container">
                <div className="section-header" style={{ textAlign: 'center' }}>
                    <h2 className="section-title">Preventive Mental Health at Scale</h2>
                    <p className="section-subtitle">
                        ResilicareAI is a clinically-aligned, AI-powered platform designed to detect, prevent, and mitigate burnout before escalation.
                    </p>
                </div>
                {/* Reusing existing grid styles or inline for now to ensure grid layout */}
                <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
                    {features.map((feature, index) => (
                        <div key={index} className="advantage-card" style={{ padding: '2rem', backgroundColor: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                            <div className="feature-icon" style={{ color: '#2563eb', marginBottom: '1rem' }}>
                                {feature.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{feature.title}</h3>
                            <p style={{ color: '#4b5563' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
                <div style={{ marginTop: '3rem', textAlign: 'center', maxWidth: '800px', marginInline: 'auto' }}>
                    <p style={{ fontSize: '1.125rem', color: '#111827', fontWeight: '500' }}>
                        ResilicareAI integrates preventive, early-detection, and escalation care within a unified digital resilience continuum.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Advantage;
