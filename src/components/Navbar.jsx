"use client";

import { motion } from 'framer-motion';
import PillNav from "./PillNav";
import { popVariant, slideInVariant } from '../lib/animation';

 function RightNav(){
    return (
        <PillNav
           
            items={[
                {label: 'Home', href: '#hero'},
                { label: 'About', href: '#about' },
                { label: 'Research', href: '#research' },
                { label: 'Projects', href: '#projects' },
                { label: 'Contact', href: '#contact' }
            ]}
            activeHref="/"
            className="custom-nav"
            ease="power12.easeOut"
            baseColor="#000000"
            pillColor="#ffffff"
            hoveredPillTextColor="#ffffff"
            pillTextColor="#000000"
            />
    );
}
export default function Navbar() {

  

  return (
    <motion.nav 
      className="fixed top-0 w-full z-50 bg-bg/80 backdrop-blur border-b border-gray-800"
      variants={popVariant}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
        <motion.a 
          href="#"
          variants={slideInVariant}
          initial="hidden"
          animate="visible"
        >
          <div className="text-3xl font-bold gradient-text cursor-pointer">Dr. Swati Hira</div>
        </motion.a>
        
        <RightNav />
        
       
      </div>
    </motion.nav>
  );
}
