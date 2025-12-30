'use client';
import React from 'react'
import { motion } from 'framer-motion'
import { containerVariant, slideInVariant, fadeUpVariant } from '../lib/animation'
import Education from './Education'
import ExperienceSection from './ExperienceSection'
import { 
  Code2, Database, Cpu, Terminal, GitBranch, Sparkles, Layers 
} from 'lucide-react' 

const slideRightVariant = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2, ease: 'easeOut' } },
}

export default function About() {
  const coreSubjects = [
    { title: "Algorithms", icon: <Layers className="w-5 h-5" />, desc: "Design & Analysis" },
    { title: "Data Structures", icon: <Database className="w-5 h-5" />, desc: "Core Fundamentals" },
    { title: "Software Engineering", icon: <GitBranch className="w-5 h-5" />, desc: "Systems Design" },
    { title: "Operating Systems", icon: <Cpu className="w-5 h-5" />, desc: "Kernel & Architecture" },
    { title: "C Programming", icon: <Code2 className="w-5 h-5" />, desc: "Procedural Logic" },
  ];

  const expertTopics = ["Machine Learning", "LLMs", "NLP", "Hyperspectral Imaging"];

  return (
    <section id="about" className="min-h-screen w-full flex flex-col items-center py-20 bg-[#0a0f1a] text-gray-100">
      
      {/* --- Section 1: Main Title --- */}
      <motion.h2
        className="text-5xl font-black uppercase tracking-[0.2em] mb-16 text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-emerald-400"
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        About Me
      </motion.h2>

      {/* --- Section 2: Education & Experience Grid --- */}
      <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-20 w-full max-w-[1400px] px-10 items-start mb-32"
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <motion.div className="w-full" variants={slideInVariant}>
          <Education />
        </motion.div>

        <motion.div className="w-full" variants={slideRightVariant}>
          <ExperienceSection />
        </motion.div>
      </motion.div>

      {/* --- Section 3: Teaching Expertise (Bento Grid) --- */}
      <div className="w-full max-w-[1400px] px-10">
        <motion.h3 
          className="text-3xl font-black uppercase tracking-widest mb-12 text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-blue-400"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Teaching Expertise
        </motion.h3>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[130px]"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Core Subject Cards */}
          {coreSubjects.map((subject, i) => (
            <motion.div 
              key={i}
              variants={slideInVariant}
              className={`group relative overflow-hidden rounded-3xl p-6 bg-white/5 border border-white/10 hover:border-blue-500/40 transition-all duration-500 ${
                i === 0 ? "md:col-span-2 md:row-span-2" : "col-span-1 row-span-1"
              }`}
            >
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="p-2 w-fit rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform duration-500">
                  {subject.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white tracking-tight">{subject.title}</h4>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">{subject.desc}</p>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}

          {/* Expert Lectures Featured Card */}
          <motion.div 
            variants={slideInVariant}
            className="md:col-span-2 md:row-span-2 lg:col-span-2 rounded-3xl p-8 relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-transparent to-blue-500/10 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.05)] hover:border-emerald-500/40 transition-all duration-500"
          >
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
                <h4 className="text-xl font-black uppercase text-white tracking-tighter">Expert Lectures</h4>
              </div>
              
              <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-grow">
                Delivered specialized technical sessions on Machine Learning architectures, LLM fine-tuning, and Hyperspectral data analysis.
              </p>

              <div className="flex flex-wrap gap-2">
                {expertTopics.map((topic, i) => (
                  <span 
                    key={i} 
                    className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
            <Terminal className="absolute -bottom-8 -right-8 w-40 h-40 text-white/[0.03] -rotate-12 pointer-events-none" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}