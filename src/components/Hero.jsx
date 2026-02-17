import React from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const scrollToContact = () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="badge-dot"></span>
                        Resilicare AI
                    </div>
                    <h1 className="hero-title">
                        Digital Resilience Infrastructure <br />
                        <span className="text-gradient">Addressing the UK’s Workforce Burnout Crisis</span>
                    </h1>
                    <p className="hero-subtitle">
                        A clinically-informed, scalable digital platform delivering preventive mental health support for healthcare systems and high-risk workforces.
                    </p>
                    <div className="hero-actions">
                        <button onClick={scrollToContact} className="btn btn-primary btn-lg">
                            Request NHS Pilot
                            <ArrowRight size={18} className="btn-icon" />
                        </button>
                        <button className="btn btn-outline btn-lg">
                            Partner for Deployment
                        </button>
                    </div>

                    <div className="hero-stats">
                        {/* Stats removed as they are moving to a separate section */}
                        <div className="stat-item">
                            <span className="stat-value">24/7</span>
                            <span className="stat-label">AI Remote Monitoring</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-value">15min</span>
                            <span className="stat-label">Average Setup Time</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-value">30%</span>
                            <span className="stat-label">Cost Reduction</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-value">60s</span>
                            <span className="stat-label">Daily AI Check-in</span>
                        </div>
                    </div>
                </div>

                {/* Visual Decoration */}
                <div className="hero-visual">
                    {/* Video Background */}


                    <div className="glow-sphere sphere-1"></div>
                    <div className="glow-sphere sphere-2"></div>
                </div>
            </div>
            <div className="video-background">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="hero-video"
                    poster="https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-senior-couple-walking-in-the-park-4248-large.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                <div className="video-overlay"></div>
            </div>
        </section>
    );
};

export default Hero;
