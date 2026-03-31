"use client";

import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-ivory/80 py-20 px-6 border-t border-ivory/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <h3 className="text-2xl font-serif text-ivory tracking-widest uppercase mb-8">
              JOIE <span className="text-accent-gold font-light">SALON</span>
            </h3>
            <p className="text-sm leading-relaxed mb-8 italic opacity-70">
              A premium sanctuary dedicated to excellence in beauty and relaxation in the heart of Karachi.
            </p>
            <div className="flex space-x-5">
              <a href="#" className="hover:text-accent-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-accent-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-accent-gold transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest text-ivory mb-8 border-b border-ivory/10 pb-4 inline-block">Services</h4>
            <ul className="space-y-4 text-sm tracking-wide">
              <li><a href="#" className="hover:text-accent-gold transition-colors">Hair Styling & Color</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors">Skincare & Facials</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors">Nail Care</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors">Spa & Massage</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest text-ivory mb-8 border-b border-ivory/10 pb-4 inline-block">Links</h4>
            <ul className="space-y-4 text-sm tracking-wide">
              <li><a href="#" className="hover:text-accent-gold transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors">Book Now</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors">Testimonials</a></li>
              <li><a href="#" className="hover:text-accent-gold transition-colors">Location</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-widest text-ivory mb-8 border-b border-ivory/10 pb-4 inline-block">Contact</h4>
            <ul className="space-y-4 text-sm tracking-wide opacity-70">
              <li className="flex items-center space-x-3">
                <Phone size={14} className="text-accent-gold" />
                <span>+92 300 2033143</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={14} className="text-accent-gold" />
                <span>info@joiesalon.pk</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={14} className="text-accent-gold mt-1" />
                <span>Phase 6 Bukhari Commercial, Karachi</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-ivory/10 text-center">
          <p className="text-[10px] uppercase tracking-widest opacity-40">
            © 2026 Joie Salon & Spa. All Rights Reserved. Crafted with <span className="text-accent-gold">❤</span> in Karachi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
