import React, { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-cream shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top contact bar */}
        <div className="hidden md:flex justify-end items-center py-2 text-sm text-slate-blue border-b border-warm-beige">
          <div className="flex items-center space-x-6">
            <a href="tel:214-213-0827" className="flex items-center hover:text-primary-blue transition-colors">
              <Phone size={14} className="mr-1" />
              (214) 213-0827
            </a>
            <a href="mailto:joanne@weknowdfw.com" className="flex items-center hover:text-primary-blue transition-colors">
              <Mail size={14} className="mr-1" />
              joanne@weknowdfw.com
            </a>
          </div>
        </div>

        {/* Main navigation */}
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-primary-blue">
            WeKnowDFW<span className="text-copper-gold">.com</span>
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-slate-blue hover:text-primary-blue font-medium transition-colors">Home</a>
            <a href="#services" className="text-slate-blue hover:text-primary-blue font-medium transition-colors">Services</a>
            <a href="#areas" className="text-slate-blue hover:text-primary-blue font-medium transition-colors">Areas</a>
            <a href="#about" className="text-slate-blue hover:text-primary-blue font-medium transition-colors">About</a>
            <a href="/contact" className="text-slate-blue hover:text-primary-blue font-medium transition-colors">Contact</a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-slate-blue"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col space-y-3">
              <a href="#home" className="text-slate-blue hover:text-primary-blue font-medium transition-colors py-2">Home</a>
              <a href="#services" className="text-slate-blue hover:text-primary-blue font-medium transition-colors py-2">Services</a>
              <a href="#areas" className="text-slate-blue hover:text-primary-blue font-medium transition-colors py-2">Areas</a>
              <a href="#about" className="text-slate-blue hover:text-primary-blue font-medium transition-colors py-2">About</a>
              <a href="/contact" className="text-slate-blue hover:text-primary-blue font-medium transition-colors py-2">Contact</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;