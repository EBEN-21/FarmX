import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Leaf,
} from "lucide-react";

const Footer = ({ scrollToSection }) => {
  // Footer Links
  const footerLinks = {
    company: [
      { name: "About Us", action: () => scrollToSection("about") },
      { name: "Products", action: () => scrollToSection("products") },
      { name: "Our Farm", href: "#" },
      { name: "Sustainability", href: "#" },
    ],
    support: [
      { name: "Contact", action: () => scrollToSection("contact") },
      { name: "FAQs", href: "#" },
      { name: "Shipping", href: "#" },
      { name: "Returns", href: "#" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
    ],
  };

  // Social Media Links
  const socialLinks = [
    { icon: <Facebook size={20} />, label: "Facebook", href: "#" },
    { icon: <Twitter size={20} />, label: "Twitter", href: "#" },
    { icon: <Instagram size={20} />, label: "Instagram", href: "#" },
    { icon: <Linkedin size={20} />, label: "LinkedIn", href: "#" },
  ];

  // Contact Info
  const contactInfo = [
    { icon: <Phone size={18} />, text: "+1 (555) 123-4567" },
    { icon: <Mail size={18} />, text: "info@farmx.com" },
    { icon: <MapPin size={18} />, text: "123 Farm Road, Green Valley" },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#2d3319] via-[#2d3319] to-[#1a1f0f] text-[#faf8f3] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#7a9b3f]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4a5d23]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-12">
        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-[#7a9b3f] rounded-xl flex items-center justify-center">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-4xl font-bold font-serif">FARMX</h3>
            </div>
            <div className="w-20 h-1 bg-gradient-to-r from-[#7a9b3f] to-transparent mb-6" />

            <p className="text-[#e8dcc7] leading-relaxed mb-8 text-lg">
              Committed to providing the freshest, highest quality eggs through
              sustainable and ethical farming practices since 2009.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-8">
              {contactInfo.map((info, i) => (
                <div key={i} className="flex items-center gap-3 text-[#e8dcc7] group">
                  <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-[#7a9b3f] transition">
                    {info.icon}
                  </div>
                  <span className="text-sm">{info.text}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <p className="text-sm font-semibold text-[#d4a574] mb-4 uppercase tracking-wider">
              Follow Us
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="w-12 h-12 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-[#7a9b3f] hover:scale-110 transition border border-white/10"
                >
                  <span className="text-[#e8dcc7] hover:text-white">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div className="grid sm:grid-cols-3 lg:grid-cols-3 gap-8 lg:col-span-7">
            {["company", "support", "legal"].map((section) => (
              <div key={section}>
                <h4 className="text-lg font-bold mb-6 text-[#d4a574] uppercase tracking-wider relative">
                  {section}
                  <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-[#7a9b3f]" />
                </h4>

                <ul className="space-y-3">
                  {footerLinks[section].map((link, i) => (
                    <li key={i}>
                      {link.action ? (
                        <button
                          onClick={link.action}
                          className="text-[#e8dcc7] hover:text-white hover:translate-x-1 transition flex items-center gap-2 group"
                        >
                          <span className="w-0 h-0.5 bg-[#7a9b3f] group-hover:w-4 transition" />
                          {link.name}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          className="text-[#e8dcc7] hover:text-white hover:translate-x-1 transition flex items-center gap-2 group"
                        >
                          <span className="w-0 h-0.5 bg-[#7a9b3f] group-hover:w-4 transition" />
                          {link.name}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/10 pt-12 pb-8 text-center">
          <h4 className="text-2xl font-bold mb-3 font-serif">
            Stay Fresh with Our Newsletter
          </h4>
          <p className="text-[#e8dcc7] mb-6">
            Get updates on new products, farming tips, and exclusive offers.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-[#e8dcc7]/50 focus:outline-none focus:border-[#7a9b3f]"
            />
            <button className="px-8 py-3 bg-[#7a9b3f] text-white rounded-xl font-semibold hover:bg-[#4a5d23] transition">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col justify-between items-center gap-4 text-sm text-[#e8dcc7]/70">
          <p>© 2026 FARMX. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Crafted with <Leaf size={16} className="text-[#7a9b3f]" /> for quality and sustainability
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
