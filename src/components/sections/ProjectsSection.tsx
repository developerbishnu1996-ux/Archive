"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { ExternalLink } from "lucide-react";

const GithubIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 9 18v4"></path>
  </svg>
);

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center space-x-4">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-glow-purple">
              Featured Work
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-neon-purple to-transparent flex-grow max-w-md"></div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {portfolioData.projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group perspective"
            >
              <div className="glass-panel p-8 rounded-2xl h-full flex flex-col transition-transform duration-500 transform-style-3d group-hover:rotate-y-2 group-hover:rotate-x-2 group-hover:scale-[1.02] border-t border-l border-white/10 hover:border-neon-purple/50">
                <h3 className="text-2xl font-bold font-display mb-4 text-white group-hover:text-neon-cyan transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-8 flex-grow leading-relaxed">
                  {project.description}
                </p>
                
                <div className="mb-8 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs font-mono px-3 py-1 bg-white/5 border border-white/10 rounded-full text-neon-blue">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4 mt-auto">
                  <a
                    href={project.githubLink}
                    className="flex items-center space-x-2 text-sm font-semibold hover:text-neon-purple transition-colors"
                  >
                    <GithubIcon size={18} />
                    <span>Source</span>
                  </a>
                  <a
                    href={project.demoLink}
                    className="flex items-center space-x-2 text-sm font-semibold hover:text-neon-cyan transition-colors"
                  >
                    <ExternalLink size={18} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
