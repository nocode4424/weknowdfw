import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail } from 'lucide-react';

const Footer = () => {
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

        <div className="border-t border-primary-blue pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-cream text-sm">
              © 2024 WeKnowDFW.com. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy" className="text-cream hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="https://sites.agentelite.com/joanne-searcy-reaNfnVjJ/wp-content/mu-plugins/includes/texas-real-estate-commission-consumer-protection-notice.pdf" target="_blank" rel="noopener noreferrer" className="text-cream hover:text-white text-sm transition-colors">Texas Real Estate Commission Consumer Protection Notice</a>
              <a href="#" className="text-cream hover:text-white text-sm transition-colors">Texas Real Estate Commission Information About Brokerage Services</a>
            </div>
          </div>
          <div className="flex justify-center mt-4">
            <div className="flex items-center space-x-2">
              <img 
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSIjRkZGRkZGIi8+Cjwvc3ZnPgo=" 
                alt="Equal Housing Opportunity" 
                className="w-4 h-4"
              />
              <span className="text-cream text-xs">Equal Housing Opportunity</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;