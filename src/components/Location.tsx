"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

const Location = () => {
  return (
    <section id="location" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="p-12 bg-ivory rounded-3xl border border-beige-luxe/20 shadow-sm"
          >
            <h2 className="text-4xl font-serif text-charcoal mb-10 text-center">Visit Our Sanctuary</h2>
            
            <div className="space-y-10">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-accent-gold mt-1">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-charcoal uppercase tracking-widest mb-2">Location</h4>
                  <p className="text-sm text-charcoal/70 leading-relaxed italic">
                    Shop no. 1, Plot 39C, Street 13, <br />
                    Phase Bukhari Commercial Area Phase 6, <br />
                    DHA, Karachi, Pakistan.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-accent-gold mt-1">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-charcoal uppercase tracking-widest mb-2">Opening Hours</h4>
                  <p className="text-sm text-charcoal/70 leading-relaxed italic">
                    Mon–Sat: 11:00 AM – 7:30 PM <br />
                    Sun: 2:00 PM – 7:30 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-accent-gold mt-1">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-charcoal uppercase tracking-widest mb-2">Contact</h4>
                  <p className="text-sm text-charcoal/70 leading-relaxed italic">
                    +92 300 2033143 <br />
                    info@joiesalon.pk
                  </p>
                </div>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.02 }}
              href="https://goo.gl/maps/YOUR_GOOGLE_MAPS_LINK"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 w-full flex items-center justify-center space-x-3 bg-charcoal text-ivory py-4 rounded-xl text-sm tracking-widest uppercase hover:bg-accent-gold transition-colors shadow-lg"
            >
              <MapPin size={16} />
              <span>Get Directions</span>
            </motion.a>
          </motion.div>
        </div>

        {/* Google Maps Embed (Mock link for Bukhari Commercial Phase 6) */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl border-4 border-ivory"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.67253578799!2d67.0678!3d24.8143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33cf85c6c06a3%3A0x7d6a7ed2cf038317!2sBukhari%20Commercial%20Area%20Phase%206%20Defence%20Housing%20Authority%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh!5e0!3m2!1sen!2spk!4v1711860000000!5m2!1sen!2spk"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Joie Salon Location"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default Location;
