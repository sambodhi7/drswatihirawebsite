'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { fadeUpVariant, containerVariant, slideInVariant } from '../lib/animation';
import { GraduationCap, Microscope, Lightbulb, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Supervision() {
  const supervisionData = [
    {
      title: "B.Tech Projects",
      count: "15+",
      description: "Mentoring undergraduate students in final year capstone projects focusing on AI & Web technologies.",
      icon: <GraduationCap className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-400",
      glow: "shadow-blue-500/20"
    },
    {
      title: "M.Tech Projects",
      count: "02",
      description: "Supervising post-graduate thesis work in advanced Machine Learning and Hyperspectral Imaging.",
      icon: <Microscope className="w-6 h-6" />,
      color: "from-emerald-500 to-teal-400",
      glow: "shadow-emerald-500/20"
    },
    {
      title: "Research Interns",
      count: "06",
      description: "Guiding young researchers through experimental setups and paper publication processes.",
      icon: <Lightbulb className="w-6 h-6" />,
      color: "from-purple-500 to-indigo-400",
      glow: "shadow-purple-500/20"
    }
  ];

  return (
    <section className="w-full py-24 px-6 flex flex-col items-center">
      <motion.div 
        className="w-full max-w-[1200px]"
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h3 
          className="text-3xl font-black uppercase tracking-widest mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 text-center"
          variants={fadeUpVariant}
        >
          Research Supervision
        </motion.h3>

        <div className="flex flex-col gap-8">
          {supervisionData.map((item, index) => (
            <motion.div
              key={index}
              variants={slideInVariant}
              whileHover={{ x: 20 }}
              className="group relative flex flex-col md:flex-row items-center gap-8 p-8 rounded-[2rem] bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] transition-all duration-500"
            >
              {/* Large Background "Ghost" Number */}
              <span className="absolute right-10 bottom-0 text-[120px] font-black text-white/[0.02] leading-none pointer-events-none group-hover:text-white/[0.05] transition-all duration-700">
                {item.count}
              </span>

              {/* Left Side: Icon & Big Number */}
              <div className="flex-shrink-0 relative">
                <div className={cn(
                  "w-24 h-24 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-2xl transition-transform duration-500 group-hover:rotate-6",
                  item.color,
                  item.glow
                )}>
                  {item.icon}
                </div>
                {/* Connecting Line (Optional Decoration) */}
                <div className="hidden md:block absolute top-full left-1/2 w-px h-8 bg-gradient-to-b from-white/20 to-transparent last:hidden" />
              </div>

              {/* Middle: Content */}
              <div className="flex-grow space-y-2">
                <div className="flex items-center gap-3">
                  <h4 className="text-2xl font-bold text-white">{item.title}</h4>
                  <div className={cn("h-px w-12 bg-gradient-to-r to-transparent", item.color.split(' ')[0].replace('from-', 'bg-'))} />
                </div>
                <p className="text-gray-400 max-w-xl text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Right Side: The Count Focus */}
              <div className="flex flex-col items-end justify-center min-w-[120px]">
                <span className={cn(
                  "text-5xl font-black italic tracking-tighter bg-clip-text text-transparent bg-gradient-to-r",
                  item.color
                )}>
                  {item.count}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gray-500 mt-2">
                  Total Students
                </span>
              </div>

              {/* Hover Decorative Element */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="text-gray-500 w-6 h-6" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}