"use client";
import React from "react";
import { Linkedin, Code, Heart, ExternalLink } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0f1a] border-t border-white/5 py-10 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          
          {/* Copyright Info */}
          <div>
            <h5 className="text-slate-200 font-bold mb-1">Dr. Swati Hira</h5>
            <p className="text-xs text-slate-500 font-medium tracking-wide">
              &copy; {currentYear} All rights reserved.
            </p>
          </div>

          {/* Developer Credit */}
          <div className="flex flex-col md:items-end gap-1">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-widest flex items-center gap-1.5">
              <Code size={12} className="text-blue-500" />
              Designed & Developed by
            </p>
            
            <a 
              href="https://www.linkedin.com/in/sambodhi7/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white transition-colors"
            >
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-[length:0%_2px] bg-no-repeat bg-left-bottom group-hover:bg-[length:100%_2px] transition-all duration-300 pb-0.5">
                Sambodhi Bhowal
              </span>
              <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-blue-400" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}