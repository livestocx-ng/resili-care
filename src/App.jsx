import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import WhyHealthcare from './components/WhyHealthcare';
import HowItWorks from './components/HowItWorks';
import Advantage from './components/Advantage';
import PolicyImpact from './components/PolicyImpact';
import WhyChoose from './components/WhyChoose';
import UseCases from './components/UseCases';
import Evidence from './components/Evidence';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import CrisisStats from './components/CrisisStats';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <CrisisStats />
        <Advantage /> {/* The Solution */}
        <Evidence /> {/* Expected Impact */}
        <PolicyImpact /> {/* Market Opportunity */}
        <HowItWorks /> {/* Global Scalability */}
        <ValueProps /> {/* Competitive Differentiation */}
        <WhyChoose /> {/* Why Now */}
        <UseCases /> {/* Target Audience */}
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
