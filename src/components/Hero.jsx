import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero = ({ scrollToSection }) => {
  const stats = [
    { number: '15+', label: 'Years Experience' },
    { number: '100K+', label: 'Eggs Daily' },
    { number: '500+', label: 'Happy Clients' }
  ];

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-[#faf8f3] to-[#e8dcc7] relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#7a9b3f]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Text */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-block">
              <span className="text-sm font-semibold tracking-widest text-[#7a9b3f] uppercase">
                Fresh from the farm
              </span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-[#2d3319] leading-tight font-serif">
              Fresh <span className="relative inline-block">
                <span className="relative z-10">Eggs</span>
                <span className="absolute bottom-2 left-0 w-full h-4 bg-[#7a9b3f]/20 -skew-y-1"></span>
              </span> From Farm to Table
            </h1>
            <p className="text-xl text-[#4a5d23] leading-relaxed max-w-xl">
              Premium quality eggs produced with sustainable farming practices. Experience the difference of truly fresh, ethically sourced eggs.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => scrollToSection('products')}
                className="px-8 py-4 bg-[#4a5d23] text-white rounded-xl font-semibold hover:bg-[#2d3319] transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center gap-2"
              >
                Explore Products
                <ChevronRight size={20} />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-transparent text-[#2d3319] border-2 border-[#4a5d23] rounded-xl font-semibold hover:bg-[#4a5d23] hover:text-white transform hover:scale-105 transition-all duration-300"
              >
                Get in Touch
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in-up animation-delay-200">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1569288063643-5d29ad64df09?w=800&h=600&fit=crop"
                alt="Fresh farm eggs"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            {/* Stats Overlay */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[90%] bg-white rounded-2xl shadow-2xl p-6 animate-fade-in-up animation-delay-400">
              <div className="grid grid-cols-3 md:grid-cols-3 gap-4 lg:gap-6 text-center">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div className="text-2xl lg:text-4xl font-bold text-[#7a9b3f] font-serif">
                      {stat.number}
                    </div>
                    <div className="text-xs text-[#4a5d23] font-medium mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;