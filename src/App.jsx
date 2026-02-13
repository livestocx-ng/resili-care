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

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <ValueProps />
        <WhyHealthcare />
        <HowItWorks />
        <Advantage />
        <PolicyImpact />
        <WhyChoose />
        <UseCases />
        <Evidence />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
