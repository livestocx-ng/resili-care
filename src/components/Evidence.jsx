import React from 'react';
import './Evidence.css';
import { Quote } from 'lucide-react';

const Evidence = () => {
    return (
        <section id="results" className="evidence section">
            <div className="container">
                <div className="evidence-header">
                    <h2 className="section-title">Results & Evidence</h2>
                    <p className="evidence-intro">
                        ResiliCare AI builds on the Virtual Ward / Hospital-at-Home model: a way to deliver care traditionally administered in hospitals — like monitoring, assessment, and nurse/clinician follow-ups — directly in the home environment.
                    </p>
                </div>

                <div className="testimonials-grid">
                    <div className="testimonial-card">
                        <Quote className="quote-icon" size={32} />
                        <p className="quote-text">
                            “ResiliCare AI helped us reduce ER visits by tracking vitals and trends early — our clinicians can intervene before escalation.”
                        </p>
                        <div className="quote-author">
                            <strong>Healthcare Administrator</strong>
                            <span>Regional Health Authority</span>
                        </div>
                    </div>

                    <div className="testimonial-card">
                        <Quote className="quote-icon" size={32} />
                        <p className="quote-text">
                            “I feel safer at home knowing my care team sees my data in real time.”
                        </p>
                        <div className="quote-author">
                            <strong>Patient & Caregiver</strong>
                            <span>Home Care Program</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Evidence;
