"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Terminal } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center space-x-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-glow-purple">
              {portfolioData.about.title}
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-neon-purple to-transparent flex-grow"></div>
          </div>

          <div className="glass-panel p-8 md:p-12 rounded-2xl relative group">
            <div className="absolute -top-6 -left-6 bg-black p-4 rounded-full border border-white/10 group-hover:border-neon-cyan transition-colors duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
              <Terminal size={32} className="text-neon-cyan" />
            </div>
            
            <p className="text-lg md:text-xl leading-relaxed text-gray-300">
              {portfolioData.about.description}
            </p>
            
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="px-4 py-2 glass rounded-full text-sm text-neon-blue font-mono">
                &gt; Problem Solver
              </div>
              <div className="px-4 py-2 glass rounded-full text-sm text-neon-cyan font-mono">
                &gt; Clean Code Advocate
              </div>
              <div className="px-4 py-2 glass rounded-full text-sm text-neon-purple font-mono">
                &gt; UI/UX Enthusiast
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
