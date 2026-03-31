"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, Scissors, Sun, Heart } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Hair Styling & Color",
    description: "Expert cuts and bespoke coloring tailored to your unique style.",
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430863?q=80&w=1950&auto=format&fit=crop",
    icon: <Scissors className="w-6 h-6" />,
  },
  {
    id: 2,
    title: "Skincare & Facials",
    description: "Rejuvenating treatments for a radiant, youthful glow.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop",
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    id: 3,
    title: "Manicures & Pedicures",
    description: "Premium nail care and artistry in a calming sanctuary.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1974&auto=format&fit=crop",
    icon: <Heart className="w-6 h-6" />,
  },
  {
    id: 4,
    title: "Luxury Spa Treatments",
    description: "Melt away stress with our signature massage and body rituals.",
    image: "https://images.unsplash.com/photo-1544161515-4af6b1d462c2?q=80&w=2070&auto=format&fit=crop",
    icon: <Sun className="w-6 h-6" />,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4"
          >
            The Joie Experience
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-charcoal mb-6"
          >
            Curated Services for the <br /> Modern Soul
          </motion.h2>
          <div className="w-20 h-0.5 bg-accent-gold mx-auto opacity-30"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden bg-ivory rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 border border-beige-luxe/20"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="p-8 relative">
                <div className="absolute -top-6 left-8 w-12 h-12 bg-ivory shadow-lg rounded-full flex items-center justify-center text-accent-gold">
                  {service.icon}
                </div>
                <h3 className="text-xl font-serif text-charcoal mb-3 group-hover:text-accent-gold transition-colors pt-2">
                  {service.title}
                </h3>
                <p className="text-sm text-charcoal/70 leading-relaxed mb-6 italic">
                  {service.description}
                </p>
                <div className="flex items-center text-[10px] uppercase tracking-widest text-accent-gold font-bold group-hover:translate-x-2 transition-transform cursor-pointer">
                  Learn More <ArrowIcon />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ArrowIcon = () => (
  <svg
    className="ml-2 w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 8l4 4m0 0l-4 4m4-4H3"
    />
  </svg>
);

export default Services;
