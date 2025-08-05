import React from 'react';
import { MapPin, TrendingUp, Users } from 'lucide-react';

const FeaturedAreas = () => {
  const areas = [
    {
      name: "Plano",
      image: "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Excellent schools and family-friendly communities",
      stats: { avgPrice: "$485K", growth: "+8.2%" }
    },
    {
      name: "Frisco",
      image: "https://images.pexels.com/photos/1642125/pexels-photo-1642125.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Rapidly growing with new developments",
      stats: { avgPrice: "$520K", growth: "+12.1%" }
    },
    {
      name: "Arlington",
      image: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Entertainment district and sports venues",
      stats: { avgPrice: "$320K", growth: "+6.8%" }
    },
    {
      name: "McKinney",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Historic charm with modern amenities",
      stats: { avgPrice: "$425K", growth: "+9.4%" }
    },
    {
      name: "Southlake",
      image: "https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Luxury living and top-rated schools",
      stats: { avgPrice: "$825K", growth: "+5.9%" }
    },
    {
      name: "Fort Worth",
      image: "https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      description: "Cultural heritage and urban convenience",
      stats: { avgPrice: "$295K", growth: "+7.3%" }
    }
  ];

  return (
    <section id="areas" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Featured <span className="text-blue-600">DFW Areas</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the diverse neighborhoods and communities that make the Dallas-Fort Worth 
            Metroplex one of the most desirable places to live in Texas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={area.image} 
                  alt={area.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {area.name}
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-4">{area.description}</p>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center text-green-600">
                    <TrendingUp size={16} className="mr-1" />
                    <span className="font-semibold">{area.stats.growth}</span>
                  </div>
                  <div className="text-primary-blue font-bold text-lg">
                    {area.stats.avgPrice}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="/contact" className="bg-copper-gold hover:bg-opacity-90 text-white font-bold px-8 py-4 rounded-lg transition-colors duration-300 inline-block">
            Explore All DFW Neighborhoods
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedAreas;