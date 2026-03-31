"use client";

import { motion } from "framer-motion";
import { MessageCircle, Send, Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const Booking = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you! Your request has been sent. We will contact you shortly.");
  };

  return (
    <section id="booking" className="py-24 bg-ivory relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent-gold uppercase tracking-[0.3em] text-xs font-semibold mb-6"
          >
            Reservations
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif text-charcoal mb-8"
          >
            Ready for your <i className="font-light italic luxury-text">Glow Up?</i>
          </motion.h2>
          <p className="text-lg text-charcoal/70 mb-12 leading-relaxed">
            Booking your appointment at Joie is simple. Choose your preferred method below, and our team will ensure your visit is nothing short of extraordinary.
          </p>

          <div className="space-y-8">
            <motion.a
              whileHover={{ x: 10 }}
              href="https://wa.me/923002033143"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-6 p-6 bg-white rounded-2xl shadow-sm border border-beige-luxe/20 group hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <MessageCircle size={28} />
              </div>
              <div>
                <h4 className="text-xl font-medium text-charcoal">Quick WhatsApp Booking</h4>
                <p className="text-sm text-charcoal/50 tracking-widest">+92 300 2033143</p>
              </div>
            </motion.a>

            <motion.div
              whileHover={{ x: 10 }}
              className="flex items-center space-x-6 p-6 bg-white rounded-2xl shadow-sm border border-beige-luxe/20 group hover:shadow-xl transition-all duration-300"
            >
              <div className="w-14 h-14 bg-charcoal rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-xl font-medium text-charcoal">Direct Call</h4>
                <p className="text-sm text-charcoal/50 tracking-widest">+92 300 2033143</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white p-12 rounded-3xl shadow-xl border border-beige-luxe/10"
        >
          <h3 className="text-2xl font-serif text-charcoal mb-8 text-center">Request a Callback</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-ivory/50 border-b border-beige-luxe/50 py-4 px-2 focus:border-accent-gold outline-none text-charcoal text-sm transition-colors"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-ivory/50 border-b border-beige-luxe/50 py-4 px-2 focus:border-accent-gold outline-none text-charcoal text-sm transition-colors"
                required
              />
            </div>
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full bg-ivory/50 border-b border-beige-luxe/50 py-4 px-2 focus:border-accent-gold outline-none text-charcoal text-sm transition-colors"
              required
            />
            <select
              className="w-full bg-ivory/50 border-b border-beige-luxe/50 py-4 px-2 focus:border-accent-gold outline-none text-charcoal text-sm transition-colors cursor-pointer"
              required
            >
              <option value="">Select Service</option>
              <option value="hair">Hair Styling & Color</option>
              <option value="skin">Skincare & Facials</option>
              <option value="nail">Manicure & Pedicure</option>
              <option value="spa">Luxury Spa</option>
            </select>
            <button
              type="submit"
              className="w-full bg-charcoal text-ivory py-4 px-8 rounded-full text-sm tracking-widest uppercase hover:bg-accent-gold transition-colors flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl mt-8"
            >
              <span>Send Request</span>
              <Send size={16} />
            </button>
          </form>
        </motion.div>
      </div>

      {/* Floating WhatsApp Button (Fixed) */}
      <a
        href="https://wa.me/923002033143"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 z-[100] bg-green-500 text-white p-5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse hover:animate-none"
      >
        <MessageCircle size={32} />
      </a>
    </section>
  );
};

export default Booking;
