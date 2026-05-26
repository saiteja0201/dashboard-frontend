import React from 'react';
import { Navbar } from '../components/navbar/Navbar';
import { Hero } from '../components/hero/Hero';
import { Services } from '../components/services/Services';
import { Workflow } from '../components/workflow/Workflow';
import { Calculator } from '../components/calculator/Calculator';
import { Banks } from '../components/banks/Banks';
import { Testimonials } from '../components/testimonials/Testimonials';
import { CTA } from '../components/cta/CTA';
import { Footer } from '../components/footer/Footer';

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-navy selection:bg-brand-blue/30 selection:text-white">
      {/* Landing navigation header */}
      <Navbar />

      {/* Main landing segments */}
      <Hero />
      <Services />
      <Workflow />
      <Calculator />
      <Banks />
      <Testimonials />
      <CTA />

      {/* Footer information */}
      <Footer />
    </div>
  );
};
export default Landing;
