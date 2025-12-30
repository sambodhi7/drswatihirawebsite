'use client';
import React from 'react'
import { motion } from 'framer-motion'
import { containerVariant, slideInVariant, fadeUpVariant } from '../lib/animation'
import Education from './Education'
import ExperienceSection from './ExperienceSection'
// import ProfessionalFocus from './ProfessionalFocus' // You can remove this if replacing
import { 
  Code2, Database, Cpu, Terminal, GitBranch, Sparkles, Layers, 
  Award, Globe2, BookOpenText, Zap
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

  const supervisionMetrics = [
    { label: "B.Tech Projects", count: "15+" },
    { label: "M.Tech Projects", count: "02" },
    { label: "Research Internships", count: "06" },
  ];

  // NEW DATA: Memberships
  const memberships = [
    { 
      id: "IAENG", 
      title: "IAENG", 
      subtitle: "International Association of Engineers", 
      date: "April 2014", 
      icon: <Globe2 className="w-6 h-6" />,
      color: "from-blue-500/20 to-cyan-500/20",
      border: "border-blue-500/30"
    },
    { 
      id: "ISTE", 
      title: "ISTE", 
      subtitle: "Indian Society for Technical Education", 
      date: "Active 2024", 
      icon: <BookOpenText className="w-6 h-6" />,
      color: "from-emerald-500/20 to-teal-500/20",
      border: "border-emerald-500/30"
    },
  ];

  return (
    <section id="about" className="min-h-screen w-full flex flex-col items-center py-20 bg-[#0a0f1a] text-gray-100">
      
      {/* 1. Main Header */}
      <motion.h2
        className="text-5xl font-black uppercase tracking-[0.2em] mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400"
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        About Me
      </motion.h2>

      <div className="w-full max-w-[1400px] px-10 space-y-24">
        
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start"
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
      
        {/* SUPERVISED SECTION */}
        <motion.div 
          className="w-full py-12 border-y border-white/5 flex flex-wrap justify-center md:justify-around gap-y-8 items-center"
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
        >
          <motion.div variants={slideInVariant} className="flex flex-col items-center md:items-start mr-8">
            <h4 className="text-4xl font-black uppercase tracking-[0.1em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Supervised
            </h4>
            <p className="text-[10px] font-bold text-slate-500 tracking-[0.3em] uppercase">Academic Oversight</p>
          </motion.div>
               
          {supervisionMetrics.map((stat, i) => (
            <motion.div 
              key={i} 
              variants={slideInVariant}
              className="flex items-baseline gap-4 px-8 border-r last:border-none border-white/10"
            >
              <span className="text-4xl font-black text-blue-400 tracking-tighter">
                {stat.count}
              </span>
              <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* NEW UNIQUE MEMBERSHIP SECTION */}
        <div className="w-full">
          <motion.h3 
            className="text-2xl font-bold uppercase tracking-[0.3em] mb-10 text-slate-400 flex items-center gap-4"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
          >
            Professional Memberships <Award className="text-blue-500" />
          </motion.h3>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
          >
            {memberships.map((item, i) => (
              <motion.div
                key={i}
                variants={slideInVariant}
                whileHover={{ y: -5, scale: 1.01 }}
                className={`relative group p-1 rounded-[2rem] bg-gradient-to-br ${item.color} ${item.border} border transition-all duration-500`}
              >
                <div className="bg-[#0a0f1a]/80 backdrop-blur-xl rounded-[1.9rem] p-8 flex items-center justify-between overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="p-3 rounded-2xl bg-white/5 text-white group-hover:text-blue-400 transition-colors">
                        {item.icon}
                      </div>
                      <h4 className="text-3xl font-black tracking-tighter text-white uppercase">{item.title}</h4>
                    </div>
                    <p className="text-slate-400 font-medium mb-1">{item.subtitle}</p>
                    <div className="flex items-center gap-2 text-[10px] font-bold text-blue-500 uppercase tracking-widest">
                       <Zap size={12} fill="currentColor" /> {item.date}
                    </div>
                  </div>
                  
                  {/* Decorative Background Text */}
                  <span className="absolute -right-4 -bottom-4 text-8xl font-black text-white/[0.02] pointer-events-none select-none italic">
                    {item.id}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* TEACHING EXPERTISE SECTION */}
        <div className="pb-10">
          <motion.h3 
            className="text-2xl font-bold uppercase tracking-[0.3em] mb-12 text-slate-400"
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
          >
            Teaching Expertise
          </motion.h3>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[130px]"
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
          >
            {coreSubjects.map((subject, i) => (
              <motion.div 
                key={i}
                variants={slideInVariant}
                whileHover={{ scale: 1.02 }}
                className={`group relative overflow-hidden rounded-3xl p-6 bg-white/5 border border-white/10 ${
                  i === 0 ? "md:col-span-2 md:row-span-2" : "col-span-1 row-span-1"
                }`}
              >
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="p-2 w-fit rounded-xl bg-blue-500/10 text-blue-400">
                    {subject.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white tracking-tight">{subject.title}</h4>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">{subject.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.div 
              variants={slideInVariant}
              className="md:col-span-2 md:row-span-2 lg:col-span-2 rounded-3xl p-8 relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-transparent to-blue-500/10 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.05)]"
            >
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                  <h4 className="text-xl font-black uppercase text-white tracking-tighter">Expert Lectures</h4>
                </div>
                <p className="text-sm text-slate-400 mb-6 flex-grow">ML architectures, LLM fine-tuning, and Hyperspectral analysis.</p>
                <div className="flex flex-wrap gap-2">
                  {expertTopics.map((topic, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">{topic}</span>
                  ))}
                </div>
              </div>
              <Terminal className="absolute -bottom-8 -right-8 w-40 h-40 text-white/[0.03] -rotate-12" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}