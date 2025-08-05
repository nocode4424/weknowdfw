import React, { useState } from 'react';
import { Send, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    currentAddress: '',
    phone: '',
    cityMovingTo: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent('New Lead from WeKnowDFW.com');
    const body = encodeURIComponent(`
Name: ${formData.name}
Current Address: ${formData.currentAddress}
Phone: ${formData.phone}
City Looking to Move To: ${formData.cityMovingTo}
    `);
    
    window.location.href = `mailto:joanne@weknowdfw.com?subject=${subject}&body=${body}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-warm-beige">
      {/* Header */}
      <header className="bg-cream shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold text-primary-blue">
              WeKnowDFW<span className="text-copper-gold">.com</span>
            </Link>
            <Link to="/" className="flex items-center text-slate-blue hover:text-primary-blue transition-colors">
              <ArrowLeft className="mr-2" size={20} />
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Contact Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-blue mb-6">
                Let's Get <span className="text-primary-blue">Started</span>
              </h1>
              <p className="text-xl text-slate-blue">
                Tell us about your real estate needs and we'll get back to you right away.
              </p>
            </div>

            <div className="bg-cream p-8 rounded-xl shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-slate-blue font-semibold mb-2">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-lg"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-slate-blue font-semibold mb-2">Current Address *</label>
                  <input
                    type="text"
                    name="currentAddress"
                    value={formData.currentAddress}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-lg"
                    placeholder="Enter your current address"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-slate-blue font-semibold mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-lg"
                    placeholder="(214) 555-0123"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-slate-blue font-semibold mb-2">City You're Looking to Move To *</label>
                  <input
                    type="text"
                    name="cityMovingTo"
                    value={formData.cityMovingTo}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-lg"
                    placeholder="e.g., Plano, Frisco, Dallas, Arlington..."
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-olive-green hover:bg-opacity-90 text-white font-bold py-4 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center text-lg"
                >
                  Send My Information
                  <Send className="ml-2" size={20} />
                </button>
              </form>

              <div className="mt-8 pt-8 border-t border-warm-beige text-center">
                <p className="text-slate-blue mb-4">
                  <strong>Prefer to call?</strong> We're here to help!
                </p>
                <a 
                  href="tel:214-213-0827" 
                  className="text-2xl font-bold text-primary-blue hover:text-copper-gold transition-colors"
                >
                  (214) 213-0827
                </a>
                <p className="text-slate-blue mt-2">
                  Available 7 days a week
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;