import React from 'react';
import { CheckCircle } from 'lucide-react';

const Products = ({ scrollToSection }) => {
  const products = [
    {
      name: "Organic Free-Range Eggs",
      description: "Our premium organic eggs from hens raised on certified organic feed with complete outdoor access. Rich in nutrients and bursting with flavor.",
      badge: "BESTSELLER",
      features: ["USDA Organic", "Free-Range", "Non-GMO"],
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=800&h=600&fit=crop"
    },
    {
      name: "Cage-Free Brown Eggs",
      description: "High-quality brown eggs from hens raised in spacious barns with freedom to roam. Perfect for everyday cooking and baking needs.",
      badge: "POPULAR",
      features: ["Cage-Free", "Vegetarian Fed", "Omega-3"],
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=800&h=600&fit=crop"
    }
  ];

  return (
    <section id="products" className="py-24 bg-[#e8dcc7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-sm font-semibold tracking-widest text-[#7a9b3f] uppercase mb-4 block">
            Our Products
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#2d3319] font-serif">
            Premium Egg Selection
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Product Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute top-6 right-6 bg-[#d4a574] text-[#2d3319] px-6 py-2 rounded-full text-sm font-bold tracking-wide">
                  {product.badge}
                </div>
              </div>

              {/* Product Content */}
              <div className="p-8">
                <h3 className="text-3xl font-bold text-[#2d3319] mb-4 font-serif">
                  {product.name}
                </h3>
                <p className="text-[#4a5d23] leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-3 mb-6">
                  {product.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="flex items-center gap-2 text-sm text-[#4a5d23] bg-[#faf8f3] px-4 py-2 rounded-lg"
                    >
                      <CheckCircle size={16} className="text-[#7a9b3f]" />
                      {feature}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full px-8 py-4 bg-[#4a5d23] text-white rounded-xl font-semibold hover:bg-[#2d3319] transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;