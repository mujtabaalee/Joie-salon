"use client";

import { motion } from "framer-motion";
import { Star, Instagram, Facebook } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Sana Ahmed",
    text: "Joie is truly a sanctuary. The hair coloring service was flawless, and the ambiance is so calming. Easily the best salon in DHA.",
    stars: 5,
  },
  {
    id: 2,
    name: "Zainab Malik",
    text: "Their facials are life-changing! My skin has never looked better. Highly recommend the Hydrafacial treatment.",
    stars: 5,
  },
  {
    id: 3,
    name: "Ayesha Khan",
    text: "Top-notch service and professional staff. I've been coming here for a year and it's always an exceptional experience.",
    stars: 4,
  },
];

const SocialProof = () => {
  return (
    <section id="testimonials" className="py-24 bg-charcoal text-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl md:text-5xl font-serif mb-6"
          >
            What Our Clients <i className="font-light">Adore</i>
          </motion.h2>
          <div className="flex justify-center items-center space-x-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="#C5A059" className="text-accent-gold" />
            ))}
            <span className="ml-4 text-xs tracking-widest uppercase opacity-70">
              4.8 Stars on Google
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative p-10 bg-ivory/5 border border-ivory/10 rounded-2xl"
            >
              <div className="text-accent-gold mb-6 text-4xl font-serif">“</div>
              <p className="text-lg italic opacity-90 leading-relaxed mb-8">
                {t.text}
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-accent-gold rounded-full mr-4 flex items-center justify-center font-bold text-charcoal">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-medium tracking-wide">{t.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest opacity-50">Verified Client</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mock Instagram Feed */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-3 mb-10 border border-ivory/20 px-6 py-2 rounded-full hover:bg-ivory hover:text-charcoal transition-colors cursor-pointer">
            <Instagram size={18} />
            <span className="text-xs tracking-[0.2em] uppercase">Follow @joiesalon_karachi</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <motion.div
                key={item}
                whileHover={{ scale: 0.98 }}
                className="aspect-square relative overflow-hidden rounded-xl bg-ivory/10 group grayscale hover:grayscale-0 transition-all duration-700"
              >
                <Image
                  src={`https://images.unsplash.com/photo-${[
                    '1562322140-8baeececf3df',
                    '1522337660859-02fbefad1500',
                    '1487412720507-e7ab37603c6f',
                    '1516975080664-ed2fc6a32937'
                  ][item-1]}?q=80&w=2069&auto=format&fit=crop`}
                  alt={`Portfolio ${item}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
