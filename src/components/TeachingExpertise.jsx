import React from 'react';
import { 
  Code2, 
  Database, 
  Cpu, 
  Terminal, 
  GitBranch, 
  Sparkles, 
  Layers 
} from 'lucide-react';
import { cn } from '@/lib/utils';

const TeachingExpertise = () => {
  const coreSubjects = [
    { title: "Algorithms", icon: <Layers className="w-6 h-6" />, desc: "Design & Analysis" },
    { title: "Data Structures", icon: <Database className="w-6 h-6" />, desc: "Core Fundamentals" },
    { title: "Software Engineering", icon: <GitBranch className="w-6 h-6" />, desc: "Systems Design" },
    { title: "Operating Systems", icon: <Cpu className="w-6 h-6" />, desc: "Kernel & Architecture" },
    { title: "C Programming", icon: <Code2 className="w-6 h-6" />, desc: "Procedural Logic" },
  ];

  const expertTopics = ["Machine Learning", "LLMs", "NLP", "Hyperspectral Imaging"];

  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-black uppercase tracking-widest mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
        Teaching Expertise
      </h2>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[120px]">
        
        {/* 1. Core Subject Cards */}
        {coreSubjects.map((subject, i) => (
          <div 
            key={i}
            className={cn(
              "group relative overflow-hidden rounded-3xl p-6 bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all duration-500",
              i === 0 ? "md:col-span-2 md:row-span-2" : "col-span-1 row-span-1"
            )}
          >
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="p-2 w-fit rounded-xl bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform duration-500">
                {subject.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">{subject.title}</h3>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">{subject.desc}</p>
              </div>
            </div>
            {/* Subtle radial glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}

        {/* 2. Expert Lectures Featured Card */}
        <div className="md:col-span-2 md:row-span-2 lg:col-span-2 rounded-3xl p-8 relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-transparent to-blue-500/10 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.05)]">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 animate-pulse">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black uppercase text-white tracking-tighter">Expert Lectures</h3>
            </div>
            
            <p className="text-slate-400 leading-relaxed mb-8">
              Delivered specialized technical sessions on cutting-edge research and modern AI architectures for academic and industrial audiences.
            </p>

            <div className="flex flex-wrap gap-2">
              {expertTopics.map((topic, i) => (
                <span 
                  key={i} 
                  className="px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
          
          {/* Decorative Background Icon */}
          <Terminal className="absolute -bottom-10 -right-10 w-48 h-48 text-white/[0.02] -rotate-12" />
        </div>

      </div>
    </section>
  );
};

export default TeachingExpertise;