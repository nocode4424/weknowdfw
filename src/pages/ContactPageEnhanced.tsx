import React, { useState } from 'react';
import { Send, ArrowLeft, Check, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ContactPageEnhanced = () => {
  const [formData, setFormData] = useState({
    name: '',
    currentAddress: '',
    phone: '',
    cityMovingTo: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      const response = await fetch('/api/send-email-resend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          currentAddress: '',
          phone: '',
          cityMovingTo: '',
          email: '',
          message: ''
        });
        // Auto-hide success message after 5 seconds
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        throw new Error('Failed to send email');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      // Fallback to mailto
      const subject = encodeURIComponent('New Lead from WeKnowDFW.com');
      const body = encodeURIComponent(`
Name: ${formData.name}
Email: ${formData.email}
Current Address: ${formData.currentAddress}
Phone: ${formData.phone}
City Looking to Move To: ${formData.cityMovingTo}
Message: ${formData.message}
      `);
      
      window.location.href = `mailto:joanne@weknowdfw.com?subject=${subject}&body=${body}`;
      setSubmitStatus('success');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

            {/* Success/Error Messages */}
            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center">
                <Check className="mr-2" size={20} />
                Thank you! Your information has been sent successfully. We'll contact you soon.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg flex items-center">
                <AlertCircle className="mr-2" size={20} />
                There was an error sending your message. Please try again or call us directly.
              </div>
            )}

            <div className="bg-cream p-8 rounded-xl shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-blue font-semibold mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-lg"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-slate-blue font-semibold mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-lg"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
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
                      placeholder="e.g., Plano, Frisco, Dallas..."
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-slate-blue font-semibold mb-2">Current Address</label>
                  <input
                    type="text"
                    name="currentAddress"
                    value={formData.currentAddress}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-lg"
                    placeholder="123 Main St, City, State"
                  />
                </div>
                
                <div>
                  <label className="block text-slate-blue font-semibold mb-2">Additional Message (Optional)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-warm-beige rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-transparent text-lg"
                    placeholder="Tell us more about what you're looking for..."
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-olive-green hover:bg-opacity-90 disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center text-lg"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send My Information
                      <Send className="ml-2" size={20} />
                    </>
                  )}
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

            {/* Additional Info */}
            <div className="mt-12 bg-white p-8 rounded-xl shadow-md">
              <h2 className="text-2xl font-bold text-slate-blue mb-4">What Happens Next?</h2>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-start">
                  <div className="bg-copper-gold text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">1</div>
                  <p>We'll review your information and reach out within 24 hours</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-copper-gold text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">2</div>
                  <p>Schedule a consultation to discuss your specific needs</p>
                </div>
                <div className="flex items-start">
                  <div className="bg-copper-gold text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5 mr-3">3</div>
                  <p>Start your personalized home search with expert guidance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPageEnhanced;