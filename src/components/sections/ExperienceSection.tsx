"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Briefcase } from "lucide-react";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-black/50">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-glow inline-block">
            Journey
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-neon-blue via-neon-purple to-transparent"></div>

          {portfolioData.experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex items-center justify-between mb-12 w-full ${
                index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
              } flex-col`}
            >
              <div className="w-full md:w-5/12"></div>
              
              <div className="z-20 absolute left-0 md:left-1/2 transform -translate-x-[11px] md:-translate-x-1/2 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-black border-2 border-neon-cyan shadow-[0_0_10px_rgba(0,255,204,0.8)]"></div>
              </div>

              <div className="w-full md:w-5/12 pl-8 md:pl-0">
                <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-neon-blue/30 transition-colors">
                  <div className="flex items-center space-x-2 text-neon-blue mb-2">
                    <Briefcase size={16} />
                    <span className="font-mono text-sm">{exp.period}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                  <h4 className="text-md text-gray-400 mb-4 font-mono">{exp.company}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
