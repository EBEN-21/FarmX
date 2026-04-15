import React, { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Phone size={24} />,
      label: "Phone",
      value: "+1 (555) 123-4567"
    },
    {
      icon: <Mail size={24} />,
      label: "Email",
      value: "info@farmx.com"
    },
    {
      icon: <MapPin size={24} />,
      label: "Location",
      value: "123 Farm Road, Green Valley"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#faf8f3]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in-up">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-[#2d3319] mb-6 font-serif">
                Let's Connect
              </h2>
              <p className="text-xl text-[#4a5d23] leading-relaxed">
                Interested in our products or have questions? We'd love to hear from you. Reach out and we'll get back to you as soon as possible.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="w-14 h-14 bg-[#7a9b3f] rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-sm text-[#4a5d23] font-medium">{info.label}</div>
                    <div className="text-lg text-[#2d3319] font-semibold">{info.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 rounded-3xl shadow-2xl animate-fade-in-up animation-delay-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[#2d3319] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 bg-[#faf8f3] border-2 border-transparent rounded-xl focus:border-[#7a9b3f] focus:bg-white outline-none transition-all duration-300 text-[#2d3319]"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#2d3319] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-5 py-4 bg-[#faf8f3] border-2 border-transparent rounded-xl focus:border-[#7a9b3f] focus:bg-white outline-none transition-all duration-300 text-[#2d3319]"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#2d3319] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-5 py-4 bg-[#faf8f3] border-2 border-transparent rounded-xl focus:border-[#7a9b3f] focus:bg-white outline-none transition-all duration-300 resize-none text-[#2d3319]"
                  placeholder="Tell us about your inquiry..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-[#4a5d23] text-white rounded-xl font-semibold hover:bg-[#2d3319] transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;