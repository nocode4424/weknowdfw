import React from 'react';
import { Home, TrendingUp, Key, Users, Calculator, Building } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Home className="text-primary-blue" size={40} />,
      title: "Residential Sales",
      description: "Expert guidance for buying and selling homes throughout the DFW Metroplex with personalized service."
    },
    {
      icon: <TrendingUp className="text-primary-blue" size={40} />,
      title: "Investment Properties",
      description: "Identify lucrative investment opportunities in Dallas-Fort Worth's growing real estate market."
    },
    {
      icon: <Key className="text-primary-blue" size={40} />,
      title: "First-Time Buyers",
      description: "Specialized support for first-time homebuyers navigating the DFW market with confidence."
    },
    {
      icon: <Users className="text-primary-blue" size={40} />,
      title: "Relocation Services",
      description: "Comprehensive relocation assistance for families and professionals moving to the DFW area."
    },
    {
      icon: <Calculator className="text-primary-blue" size={40} />,
      title: "Market Analysis",
      description: "In-depth market analysis and pricing strategies based on local DFW market expertise."
    },
    {
      icon: <Building className="text-primary-blue" size={40} />,
      title: "Leasing Services",
      description: "Professional leasing services for property owners and tenants in the Dallas-Fort Worth region."
    }
  ];

  return (
    <section id="services" className="py-20 bg-warm-beige">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-blue mb-6">
            Our <span className="text-primary-blue">Specialties</span>
          </h2>
          <p className="text-xl text-slate-blue max-w-3xl mx-auto">
            We offer comprehensive real estate services tailored to the unique Dallas-Fort Worth market, 
            ensuring exceptional results for every client.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-cream p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-blue mb-4">{service.title}</h3>
              <p className="text-slate-blue leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="/contact" className="bg-olive-green hover:bg-opacity-90 text-white font-bold px-8 py-4 rounded-lg transition-colors duration-300 inline-block">
            Learn More About Our Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;