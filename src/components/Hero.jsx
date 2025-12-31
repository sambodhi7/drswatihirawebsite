"use client";
import React from 'react';
import { Mail, Phone } from 'lucide-react'; // Optional: using lucide-react for the icons
import { motion } from 'framer-motion';
import { containerVariant, fadeUpVariant, popVariant } from '../lib/animation';

const Hero = () => {
  return (
    <motion.section 
      className="w-full flex flex-col items-center justify-center  px-6 text-center pt-29 pb-10"
      variants={containerVariant}
      initial="hidden"
      animate="visible"
      id="hero"
    >
      
      <motion.div 
        className="mb-6 flex items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-emerald-400 text-white text-4xl font-bold shadow-lg"
        variants={popVariant}
      >
        SH
      </motion.div>

  
      <motion.h1 
        className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight"
        variants={fadeUpVariant}
      >
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
          Dr. Swati Hira
        </span>
      </motion.h1>

    
      <motion.div 
        className="mb-5 space-y-1"
        variants={fadeUpVariant}
      >
        <h2 className="text-2xl md:text-3xl text-gray-300 mb-4 ">
          Assistant Professor
        </h2>
        <p className="text-lg text-gray-400 mb-2">
          Indian Institute of Information Technology (IIIT) Nagpur
        </p>
        <p className="text-md text-gray-500 mb-3">
          Nagpur, Maharashtra, India
        </p>
      </motion.div>

  
      <motion.p 
        className="text-lg text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed"
        variants={fadeUpVariant}
      >
        AI and Machine Learning researcher with expertise in Hyperspectral Imaging, 
        Deep Learning, and Data Mining. Passionate about developing innovative 
        solutions for real-world problems.
      </motion.p>

    
      <motion.div 
        className="flex flex-wrap items-center justify-center gap-4 mb-8"
        variants={fadeUpVariant}
      >
        <a 
          href="tel:+123456789"
          className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-sm font-medium"
        >
          <Phone size={18} className="text-emerald-400" />
          +91 9921589563
        </a>
        <a 
          href="mailto:example@iiitn.ac.in"
          className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-sm font-medium"
        >
          <Mail size={18} className="text-blue-400" />
                shira@iiitn.ac.in
        </a>
         <a 
          href="mailto:example@iiitn.ac.in"
          className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-sm font-medium"
        >
          <Mail size={18} className="text-blue-400" />
                 swati.hira@gmail.com
        </a>
      
      </motion.div>

   
     
    </motion.section>
  );
};

export default Hero;