"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2070&auto=format&fit=crop"
          alt="Joie Salon Interior"
          fill
          className="object-cover brightness-[0.7] transform scale-105"
          priority
        />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-ivory uppercase tracking-[0.4em] text-xs mb-6 block font-medium"
        >
          Welcome to the Sanctuary of Beauty
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl text-ivory font-serif mb-8 leading-tight"
        >
          Where Self-Care <br className="hidden md:block" /> Meets <i className="font-light italic text-beige-luxe">Elegance</i>.
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <a
            href="https://wa.me/923002033143"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-3 bg-accent-gold text-ivory px-8 py-4 rounded-full text-sm tracking-widest uppercase transition-all duration-300 hover:bg-charcoal hover:pr-6"
          >
            <span>Request Appointment</span>
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
          </a>
          <a
            href="#services"
            className="text-ivory border-b border-ivory/50 pb-1 text-sm tracking-widest uppercase hover:text-accent-gold hover:border-accent-gold transition-colors"
          >
            Explore Services
          </a>
        </motion.div>
      </div>

      {/* Floating Elements for Premium Feel */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <div className="w-[1px] h-12 bg-ivory/50 mb-2"></div>
        <span className="text-[10px] text-ivory/70 rotate-90 uppercase tracking-widest">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;
