import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

const Contact = () => {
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
    <section id="contact" className="py-20 bg-warm-beige">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-blue mb-6">
            Ready to Get <span className="text-primary-blue">Started</span>?
          </h2>
          <p className="text-xl text-slate-blue max-w-3xl mx-auto">
            Contact us today for a free consultation. We're here to help you navigate 
            the DFW real estate market with confidence and expertise.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-cream p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-slate-blue mb-6">Send Us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-slate-blue font-semibold mb-2">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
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
                  className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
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
                  className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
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
                  className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                  placeholder="e.g., Plano, Frisco, Dallas..."
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-olive-green hover:bg-opacity-90 text-white font-bold py-4 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center"
              >
                Send Message
                <Send className="ml-2" size={20} />
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-cream p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-slate-blue mb-6">Get In Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="text-primary-blue mr-4 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-slate-blue">Phone</h4>
                    <p className="text-slate-blue">(214) 213-0827</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="text-primary-blue mr-4 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-slate-blue">Email</h4>
                    <p className="text-slate-blue">joanne@weknowdfw.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MapPin className="text-primary-blue mr-4 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-slate-blue">Office Location</h4>
                    <p className="text-slate-blue">3303 Lee Parkway, Suite 200</p>
                    <p className="text-slate-blue">Dallas, TX 75291</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="text-primary-blue mr-4 mt-1" size={24} />
                  <div>
                    <h4 className="font-semibold text-slate-blue">Office Hours</h4>
                    <p className="text-slate-blue">Monday - Friday: 8:00 AM - 7:00 PM</p>
                    <p className="text-slate-blue">Saturday - Sunday: 9:00 AM - 5:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="text-primary-blue mr-4 mt-1">
                    <span className="font-semibold">License:</span>
                  </div>
                  <div>
                    <p className="text-slate-blue">#0552321</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary-blue text-white p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">Emergency Contact</h3>
              <p className="mb-4">Need immediate assistance? We're available 24/7 for urgent real estate matters.</p>
              <a href="tel:214-213-0827" className="text-copper-gold font-semibold text-lg hover:text-opacity-80 transition-colors">
                (214) 213-0827
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;