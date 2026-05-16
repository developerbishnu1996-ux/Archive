"use client";

import { portfolioData } from "@/data/portfolioData";
import { Mail } from "lucide-react";
import Link from "next/link";

const GithubIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 9 18v4"></path></svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const TwitterIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);

export default function Footer() {
  return (
    <footer className="relative py-8 border-t border-white/10 glass">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Balabhadra Behera. All rights reserved.
          </p>
        </div>
        
        <div className="flex space-x-6">
          <Link href="#" className="text-gray-400 hover:text-neon-cyan hover:drop-shadow-[0_0_8px_rgba(0,255,204,0.8)] transition-all">
            <GithubIcon size={20} />
          </Link>
          <Link href="#" className="text-gray-400 hover:text-neon-cyan hover:drop-shadow-[0_0_8px_rgba(0,255,204,0.8)] transition-all">
            <LinkedinIcon size={20} />
          </Link>
          <Link href="#" className="text-gray-400 hover:text-neon-cyan hover:drop-shadow-[0_0_8px_rgba(0,255,204,0.8)] transition-all">
            <TwitterIcon size={20} />
          </Link>
          <Link href={`mailto:${portfolioData.contact.email}`} className="text-gray-400 hover:text-neon-cyan hover:drop-shadow-[0_0_8px_rgba(0,255,204,0.8)] transition-all">
            <Mail size={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
