"use client";
import React from 'react';
import { Mail, Phone, ChevronDown, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { containerVariant, fadeUpVariant, popVariant } from '../lib/animation';

const Hero = () => {
  return (
    <motion.section 
      className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 text-center pt-29 pb-10 overflow-hidden"
      variants={containerVariant}
      initial="hidden"
      animate="visible"
      id="hero"
    >
      
      <motion.div 
        className="mb-8 relative group"
        variants={popVariant}
      >
        <div className="absolute -inset-4 bg-blue-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition duration-700" />
        
        <div className="relative flex items-center justify-center w-20 h-20 md:w-28 md:h-28 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm shadow-2xl">
          <span className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-emerald-400 select-none">
            SH
          </span>
        </div>
        
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="absolute -bottom-2 -right-2 bg-[#0f1623] border border-white/10 p-2 rounded-full shadow-lg"
        >
           <Sparkles size={16} className="text-emerald-400 fill-emerald-400/20" />
        </motion.div>
      </motion.div>

      <motion.h1 
        className="text-5xl md:text-7xl font-black mb-6 tracking-tight"
        variants={fadeUpVariant}
      >
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-500 bg-[200%_auto] animate-gradient">
          Dr. Swati Hira
        </span>
      </motion.h1>

      <motion.div 
        className="mb-8 space-y-3"
        variants={fadeUpVariant}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
           <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
           <span className="text-sm font-bold text-emerald-300 uppercase tracking-widest">Assistant Professor</span>
        </div>

        <h2 className="text-2xl md:text-3xl text-slate-200 font-light">
          Indian Institute of Information Technology (IIIT) Nagpur
        </h2>
        <p className="text-sm md:text-base text-slate-400 font-mono uppercase tracking-wider">
          Nagpur, Maharashtra, India
        </p>
      </motion.div>

      <motion.p 
        className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        variants={fadeUpVariant}
      >
        Specializing in <span className="text-blue-400 font-medium">Hyperspectral Imaging</span>, <span className="text-emerald-400 font-medium">Deep Learning</span>, and <span className="text-purple-400 font-medium">Data Mining</span>. Passionate about bridging the gap between AI theory and real-world application.
      </motion.p>

      <motion.div 
        className="flex flex-wrap items-center justify-center gap-4 mb-20"
        variants={fadeUpVariant}
      >
        <a 
          href="tel:+919921589563"
          className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 hover:border-emerald-500/50 transition-all duration-300 group backdrop-blur-sm"
        >
          <Phone size={18} className="text-emerald-400 group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium">+91 9921589563</span>
        </a>
        
        <a 
          href="mailto:shira@iiitn.ac.in"
          className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300 group backdrop-blur-sm"
        >
          <Mail size={18} className="text-blue-400 group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium">shira@iiitn.ac.in</span>
        </a>

        <a 
          href="mailto:swati.hira@gmail.com"
          className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 group backdrop-blur-sm"
        >
          <Mail size={18} className="text-purple-400 group-hover:scale-110 transition-transform" />
          <span className="text-sm font-medium">swati.hira@gmail.com</span>
        </a>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 text-slate-500 cursor-pointer hover:text-white transition-colors"
      >
         <ChevronDown size={32} />
      </motion.div>

    </motion.section>
  );
};

export default Hero;