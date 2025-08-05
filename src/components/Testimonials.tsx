import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Plano, TX",
      text: "The WeKnowDFW team made our home buying experience seamless. Their knowledge of the Plano market was invaluable, and they found us the perfect family home within our budget.",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      location: "Frisco, TX",
      text: "Exceptional service from start to finish. They sold our home in Frisco in just two weeks for above asking price. Their marketing strategy and local expertise are unmatched.",
      rating: 5
    },
    {
      name: "Emily Chen",
      location: "Arlington, TX",
      text: "As first-time buyers, we were nervous about the process. The team guided us through every step with patience and professionalism. We couldn't be happier with our new home in Arlington.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-primary-blue text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our <span className="text-copper-gold">Clients Say</span>
          </h2>
          <p className="text-xl text-cream max-w-3xl mx-auto">
            Don't just take our word for it. Here's what real clients have to say about 
            their experience with WeKnowDFW.com.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-cream text-slate-blue p-8 rounded-xl shadow-lg relative"
            >
              <Quote className="text-primary-blue mb-4" size={32} />
              
              <p className="text-slate-blue mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center mb-4">
                <div className="flex text-copper-gold mr-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
              </div>
              
              <div>
                <div className="font-bold text-slate-blue">{testimonial.name}</div>
                <div className="text-slate-blue text-sm">{testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;