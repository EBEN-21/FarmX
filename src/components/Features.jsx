import React from 'react';
import { Leaf, CheckCircle, Package, Camera, MapPin, Phone } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Organic Feed",
      description: "Our hens are fed 100% organic, non-GMO feed ensuring the healthiest and most nutritious eggs for your family."
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Free-Range",
      description: "Happy hens produce better eggs. Our birds roam freely in spacious, natural environments with plenty of sunshine."
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Quality Certified",
      description: "All our products meet the highest industry standards and are regularly inspected for quality and safety."
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Sustainable",
      description: "We practice eco-friendly farming methods that protect our environment for future generations."
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Fresh Daily",
      description: "Eggs are collected, cleaned, and packaged daily to ensure maximum freshness when they reach your table."
    },
    {
      icon: <Phone className="w-8 h-8" />,
      title: "Local Delivery",
      description: "Fast and reliable delivery service to bring farm-fresh eggs directly to your doorstep."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white relative">
      {/* Gradient Overlay */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#e8dcc7] to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-sm font-semibold tracking-widest text-[#7a9b3f] uppercase mb-4 block">
            Why Choose FARMX
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#2d3319] font-serif max-w-3xl mx-auto leading-tight">
            Committed to Quality & Sustainability
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-[#faf8f3] p-8 rounded-2xl border border-[#2d3319]/10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 bg-[#7a9b3f] rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#2d3319] mb-3 font-serif">
                {feature.title}
              </h3>
              <p className="text-[#4a5d23] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;