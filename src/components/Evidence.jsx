import React from 'react';
import './Evidence.css';
import { TrendingDown, Users } from 'lucide-react';

const Evidence = () => {
    return (
        <section id="results" className="evidence section">
            <div className="container">
                <div className="evidence-header">
                    <h2 className="section-title">Expected Impact & Outcomes</h2>
                    <p className="evidence-intro">
                        Measurable improvements in workforce resilience and healthcare capacity.
                    </p>
                </div>

                <div className="testimonials-grid">
                    <div className="testimonial-card">
                        <TrendingDown className="quote-icon" size={32} />
                        <h3>Organizational Outcomes</h3>
                        <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                            <li style={{ marginBottom: '0.5rem' }}>• Reduced burnout progression rates</li>
                            <li style={{ marginBottom: '0.5rem' }}>• Lower absenteeism and attrition</li>
                            <li style={{ marginBottom: '0.5rem' }}>• Improved workforce retention</li>
                            <li style={{ marginBottom: '0.5rem' }}>• Data-driven mental health governance</li>
                        </ul>
                    </div>

                    <div className="testimonial-card">
                        <Users className="quote-icon" size={32} />
                        <h3>Healthcare System Outcomes</h3>
                        <ul style={{ listStyle: 'none', padding: 0, marginTop: '1rem' }}>
                            <li style={{ marginBottom: '0.5rem' }}>• Reduced strain from preventable mental health crises</li>
                            <li style={{ marginBottom: '0.5rem' }}>• Improved staff wellbeing in NHS environments</li>
                            <li style={{ marginBottom: '0.5rem' }}>• Early detection of high-risk burnout clusters</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Evidence;
