import React from 'react';
import { Award, Users, Clock, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Users className="text-primary-blue" size={32} />, number: "500+", label: "Happy Clients" },
    { icon: <Award className="text-primary-blue" size={32} />, number: "15+", label: "Years Experience" },
    { icon: <Clock className="text-primary-blue" size={32} />, number: "24/7", label: "Client Support" },
    { icon: <Heart className="text-primary-blue" size={32} />, number: "98%", label: "Satisfaction Rate" }
  ];

  return (
    <section id="about" className="py-20 bg-warm-beige">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-blue mb-6">
              Why Choose <span className="text-primary-blue">WeKnowDFW</span>?
            </h2>
            
            <p className="text-lg text-slate-blue mb-6 leading-relaxed">
              We're not just real estate agents – we're your neighbors, your advocates, and your 
              trusted partners in one of life's biggest decisions. Our deep knowledge of the 
              Dallas-Fort Worth Metroplex, combined with our commitment to exceptional service, 
              sets us apart.
            </p>
            
            <p className="text-lg text-slate-blue mb-8 leading-relaxed">
              Whether you're buying your first home, selling a property, or building an investment 
              portfolio, we bring local expertise and personalized attention to every transaction. 
              We know DFW because we live here, work here, and love calling this place home.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4">
                  <div className="flex justify-center mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold text-slate-blue mb-1">{stat.number}</div>
                  <div className="text-slate-blue text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&fit=crop"
              alt="Professional realtor team"
              className="w-full h-96 object-cover rounded-xl shadow-xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary-blue text-white p-6 rounded-xl shadow-lg">
              <div className="text-2xl font-bold">DFW Experts</div>
              <div className="text-cream">Since 2008</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;