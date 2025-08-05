import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail } from 'lucide-react';

const FooterEnhanced = () => {
  return (
    <footer className="bg-slate-blue text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-bold mb-4">
              WeKnowDFW<span className="text-copper-gold">.com</span>
            </div>
            <p className="text-cream mb-4">
              Your trusted Dallas-Fort Worth real estate experts, helping clients 
              navigate the DFW market with confidence and expertise.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-cream hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-cream hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-cream hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-cream hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-cream">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#areas" className="hover:text-white transition-colors">Areas</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-cream">
              <li><a href="/contact" className="hover:text-white transition-colors">Residential Sales</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Investment Properties</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">First-Time Buyers</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Market Analysis</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Leasing Services</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3 text-cream">
              <div className="flex items-center">
                <Phone size={16} className="mr-2" />
                <span>(214) 213-0827</span>
              </div>
              <div className="flex items-center">
                <Mail size={16} className="mr-2" />
                <span>joanne@weknowdfw.com</span>
              </div>
              <div>
                <p>3303 Lee Parkway, Suite 200</p>
                <p>Dallas, TX 75291</p>
              </div>
              <div>
                <p>License: #0552321</p>
              </div>
            </div>
          </div>
        </div>

        {/* Berkshire Hathaway Logo */}
        <div className="flex justify-center my-8">
          <div className="bg-white p-4 rounded-lg">
            <img 
              src="/bhlogo.png" 
              alt="Berkshire Hathaway HomeServices" 
              className="h-12"
            />
          </div>
        </div>

        {/* Legal Links Section */}
        <div className="border-t border-primary-blue pt-8 mt-8">
          <div className="text-center mb-6">
            <p className="text-cream text-sm">
              © 2024 WeKnowDFW.com. All rights reserved.
            </p>
          </div>
          
          {/* Legal Links Grid */}
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-6">
            <a 
              href="/privacy" 
              className="text-cream hover:text-white text-sm transition-colors text-center p-3 border border-cream/20 hover:border-copper-gold rounded-lg hover:bg-primary-blue/20"
            >
              Privacy Policy
            </a>
            <a 
              href="https://sites.agentelite.com/joanne-searcy-reaNfnVjJ/wp-content/mu-plugins/includes/texas-real-estate-commission-consumer-protection-notice.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-cream hover:text-white text-sm transition-colors text-center p-3 border border-cream/20 hover:border-copper-gold rounded-lg hover:bg-primary-blue/20"
            >
              Texas Real Estate Commission Consumer Protection Notice
            </a>
            <div className="md:col-span-2">
              <a 
                href="#" 
                className="text-cream hover:text-white text-sm transition-colors text-center p-3 border border-cream/20 hover:border-copper-gold rounded-lg hover:bg-primary-blue/20 block"
              >
                Texas Real Estate Commission Information About Brokerage Services
              </a>
            </div>
          </div>

          {/* Equal Housing Opportunity */}
          <div className="flex justify-center">
            <div className="flex items-center space-x-2 bg-primary-blue/20 px-4 py-2 rounded-lg border border-copper-gold/30">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L9.5 9.5H2L8 14L5.5 22L12 17L18.5 22L16 14L22 9.5H14.5L12 2Z" fill="#D4A574" stroke="#D4A574" strokeWidth="1"/>
              </svg>
              <span className="text-cream text-sm font-medium">Equal Housing Opportunity</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterEnhanced;