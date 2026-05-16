"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { ArrowDown } from "lucide-react";
import Scene from "@/components/3d/Scene";
import HeroObject from "@/components/3d/HeroObject";
import Particles from "@/components/3d/Particles";

export default function HeroSection() {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <Scene className="opacity-80">
        <Particles count={2000} />
        <HeroObject />
      </Scene>

      {/* Content Overlay */}
      <div className="container mx-auto px-6 relative z-10 text-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold font-display text-glow mb-6">
            {portfolioData.hero.heading}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-sans tracking-wide">
            {portfolioData.hero.subheading}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="pointer-events-auto"
        >
          <a
            href="#projects"
            className="inline-block px-8 py-4 bg-neon-purple/20 text-white font-semibold rounded-full border border-neon-purple hover:bg-neon-purple/40 hover:shadow-[0_0_20px_rgba(176,38,255,0.6)] transition-all duration-300"
          >
            {portfolioData.hero.cta}
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  );
}
