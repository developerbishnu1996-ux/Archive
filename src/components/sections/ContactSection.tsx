"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { Copy, Check, Mail, Phone } from "lucide-react";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(portfolioData.contact.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto glass-panel p-12 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-neon-cyan/50 transition-colors duration-500"
        >
          {/* Background Glow */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-sm rounded-full bg-neon-purple/10 blur-[100px] pointer-events-none group-hover:bg-neon-cyan/20 transition-colors duration-1000"></div>

          <Mail className="mx-auto text-neon-cyan mb-6" size={48} />
          
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Let&apos;s Work Together
          </h2>
          
          <p className="text-gray-400 mb-10 text-lg">
            I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
          </p>

          <div className="flex flex-col items-center gap-4">
            <div className="inline-flex items-center bg-black/50 border border-white/10 rounded-full p-2 pl-6 pr-2 max-w-full overflow-hidden w-full sm:w-auto justify-between sm:justify-start">
              <span className="text-gray-300 font-mono text-sm md:text-base mr-4 truncate flex items-center gap-3">
                <Mail size={16} className="text-neon-cyan" />
                {portfolioData.contact.email}
              </span>
              <button
                onClick={handleCopyEmail}
                className="flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition-colors shrink-0"
                title="Copy email to clipboard"
              >
                {copiedEmail ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
              </button>
            </div>

            <div className="inline-flex items-center bg-black/50 border border-white/10 rounded-full p-2 pl-6 pr-2 max-w-full overflow-hidden w-full sm:w-auto justify-between sm:justify-start">
              <span className="text-gray-300 font-mono text-sm md:text-base mr-4 truncate flex items-center gap-3">
                <Phone size={16} className="text-neon-purple" />
                {portfolioData.contact.phone}
              </span>
              <button
                onClick={handleCopyPhone}
                className="flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full p-3 transition-colors shrink-0"
                title="Copy phone to clipboard"
              >
                {copiedPhone ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
