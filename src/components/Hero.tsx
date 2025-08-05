import React from 'react';
import { ArrowRight, MapPin, Star } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-primary-blue via-slate-blue to-primary-blue text-white min-h-screen flex items-center">
      {/* Background image overlay */}
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)'
        }}
      ></div>

      <div className="relative container mx-auto px-4 py-20">
        <div className="max-w-4xl">
          <div className="flex items-center mb-6">
            <MapPin className="text-copper-gold mr-2" size={24} />
            <span className="text-copper-gold font-semibold text-lg">Dallas-Fort Worth Metroplex</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            We Know
            <span className="block text-copper-gold">DFW Real Estate</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-cream max-w-2xl leading-relaxed">
            Your trusted local experts specializing in Dallas-Fort Worth properties. 
            From luxury homes to investment opportunities, we make your real estate dreams reality.
          </p>

          <div className="flex items-center mb-8">
            <div className="flex text-copper-gold mr-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
            </div>
            <span className="text-cream">Rated 5 stars by 200+ satisfied clients</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="/contact" className="bg-olive-green hover:bg-opacity-90 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
              Start Your Search
              <ArrowRight className="ml-2" size={20} />
            </a>
            <a href="/contact" className="border-2 border-white hover:bg-white hover:text-primary-blue font-bold px-8 py-4 rounded-lg transition-all duration-300 text-center">
              Schedule Consultation
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;