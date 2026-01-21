import React from 'react';
import ServiceCard from './ServiceCard';
import { services } from '../data/servicesData';

const Services = () => {
  return (
    <section id="services" className="py-12 sm:py-16 lg:py-24 bg-amber-50/70">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-14 px-4">
          <span className="section-label">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Our Services
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-family-display)" }}>
            Hire Developers for Any Technology Stack
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            From startups to Fortune 500 companies, we provide skilled developers 
            who integrate seamlessly with your team and deliver results.
          </p>
        </div>

        {/* cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className="animate-fade-in-up opacity-0"
              style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
            >
              <ServiceCard
                title={service.title}
                description={service.description}
                icon={service.icon}
                features={service.features}
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">Need specialized talent?</p>
          <a href="#contact" className="btn-outline text-sm sm:text-base">
            Talk to Our Experts
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
