"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import Scene from "@/components/3d/Scene";
import SkillIcons from "@/components/3d/SkillIcons";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="flex items-center space-x-4 mb-12">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-glow">
                Skills
              </h2>
              <div className="h-[1px] bg-gradient-to-r from-neon-cyan to-transparent flex-grow"></div>
            </div>

            <div className="space-y-6">
              {portfolioData.skills.map((skill, index) => (
                <div key={skill.name} className="relative">
                  <div className="flex justify-between mb-1">
                    <span className="font-mono text-sm tracking-widest text-gray-300 uppercase">{skill.name}</span>
                    <span className="font-mono text-sm text-neon-cyan">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full bg-gradient-to-r from-neon-blue to-neon-cyan rounded-full relative"
                    >
                      <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/50 blur-[2px]"></div>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full md:w-1/2 h-[500px] relative rounded-3xl glass-panel overflow-hidden"
          >
            <Scene>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <SkillIcons />
            </Scene>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
