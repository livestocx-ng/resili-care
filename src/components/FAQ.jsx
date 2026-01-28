import React, { useState } from 'react';
import './FAQ.css';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            q: "How secure is patient data?",
            a: "ResiliCare AI uses industry-standard encryption and strictly complies with healthcare privacy laws to ensure your data is always protected."
        },
        {
            q: "What devices are supported?",
            a: "We support a wide range of devices including blood pressure monitors, pulse oximeters, and wearables. All devices are HIPAA/PIPEDA compliant."
        },
        {
            q: "Is internet required?",
            a: "Models require basic connectivity for real-time updates, but our devices feature offline buffering to store data until a connection is re-established."
        }
    ];

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <section className="faq section">
            <div className="container">
                <h2 className="section-title text-center">Frequently Asked Questions</h2>
                <div className="faq-wrapper">
                    {faqs.map((item, index) => (
                        <div
                            key={index}
                            className={`faq-item ${openIndex === index ? 'open' : ''}`}
                            onClick={() => toggle(index)}
                        >
                            <div className="faq-question">
                                <h3>{item.q}</h3>
                                <span className="faq-icon">
                                    {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                                </span>
                            </div>
                            <div className="faq-answer">
                                <p>{item.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
