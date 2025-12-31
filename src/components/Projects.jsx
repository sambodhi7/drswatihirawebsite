"use client";
import React, { useRef, useState } from "react";
import { useMotionValueEvent, useScroll, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ExternalLink, Play, Layers, CheckCircle2, Clock, Zap } from 'lucide-react';
import { containerVariant, slideInVariant, fadeUpVariant } from '../lib/animation';

const projectsData = [
  {
    title: "Travel with Brains",
    area: ["Health", "Elderly Care"],
    description: "A platform for elderly individuals to strengthen physical and mental well-being via tailored games. Includes 'Know Your Companion' for safety and social connection.",
    status: "Deployed",
    details: "Runner-up in SIH 2023.",
    link: "https://travel-with-brains.vercel.app/",
    type: "image",
    image: "/3.gif" 
  },
  {
    title: "Coal Quality Exploration",
    area: ["Hyperspectral Imaging", "Deep Learning", "Smart Mining"],
    description: "A cloud-based system developed for real-time prediction of coal quality using hyperspectral imaging. Funded by the Ministry of Coal (₹103 Lakhs), supporting rapid, non-destructive analysis.",
    status: "Deployed",
    details: "Paper Published (SCIE), Patent Published.",
    link: "https://www.youtube.com/watch?v=T4qreT9HSMY",
    type: "video",
    videoId: "T4qreT9HSMY",
    image: null
  },
  {
    title: "VirtualRX: Digital Medical Practices",
    area: ["Health Informatics", "IoT", "Secure Data"],
    description: "A secure system for managing patient health data with code-based access. Connects receptionists, doctors, and hardware for capturing initial health parameters.",
    status: "Completed",
    details: "Patent granted, Paper published.",
    link: "https://www.youtube.com/watch?v=mIZC4hHxx58",
    type: "video",
    videoId: "mIZC4hHxx58",
    image: null
  },
  {
    title: "Multidimensional Model Analysis",
    area: ["Data Mining", "Socio-economic Analysis"],
    description: "An analytics platform allowing users to analyze large-scale datasets (CSV, DB) via ETL, algorithmic analysis, and graphical outputs. Supports custom and public models (World Bank, IMF).",
    status: "Completed",
    details: "PhD Task. Two SCI papers published.",
    link: "http://mydataml.in:8080/multi_dim_web/",
    type: "image",
    image: "/1.png" 
  },
  {
    title: "Mahabal Agro Industries",
    area: ["Agro Tech", "Waste Management"],
    description: "A sustainability-focused platform for organic waste valorization. Showcases operations involving sugar industries and mushroom farms to promote eco-friendly agriculture.",
    status: "Completed",
    details: "Client Project for Mahabal Agro.",
    link: "https://mahabalagroindustries.com/",
    type: "image",
    image: "/2.png" 
  },
  {
    title: "GCV Analyzer",
    area: ["Automation", "Coal Assessment"],
    description: "Web-based GCV Prediction platform deployed for CSIR-CIMFR. Automates coal quality assessment directly from proximate analysis data, eliminating bomb calorimeter testing.",
    status: "Completed",
    details: "Copyright filed by CSIR-CIMFR & IIIT Nagpur.",
    link: "#",
    type: "image",
    image: null
  },
  
  {
    title: "Remotely Enabled Comm. System",
    area: ["Smart Agriculture", "IoT"],
    description: "Communication system for operating agricultural appliances via multiple electrical sockets remotely.",
    status: "Completed",
    details: "Paper and Patent published.",
    link: "https://youtu.be/Zk2cGgFaqOI",
    type: "video",
    videoId: "Zk2cGgFaqOI",
    image: null
  },
  {
    title: "Transparent MNREGA",
    area: ["Governance", "Blockchain", "AI"],
    description: "Proof of concept to improve MNREGA transparency. Features object detection for plagiarism checks, OCR, and AR measurement utilities.",
    status: "Hackathon Winner",
    details: "1st Prize Hackanova 2.0 (TCET Mumbai).",
    link: "https://github.com/jhamadhav/MNREGA_Hackanova_thisDot",
    type: "video",
    videoId: "Vlk-5HigI8k",
    image: null
  },
  {
    title: "Indigenous Hyperspectral Camera",
    area: ["Optics", "Hardware Dev", "Deep Learning"],
    description: "Development of a specialized hyperspectral imaging camera for instant coal quality prediction. Phase 1 (custom NIR sensor) completed.",
    status: "Completed",
    details: "Funded by Ministry of Coal (₹110 Lakhs). Patent filed.",
    link: "#",
    type: "image",
    image: null
  },
  {
    title: "Smart Laboratory Automation",
    area: ["AI", "Industrial Automation"],
    description: "AI-driven web platform to automate the complete coal analysis process for CSIR-CIMFR. Replaces manual verification with a fully digital workflow.",
    status: "Ongoing (70%)",
    details: "First phase completed.",
    link: "#",
    type: "image",
    image: null
  }
];

const getTagStyle = (tag) => {
  const styles = [
    "bg-blue-500/10 text-blue-300 border-blue-500/20",
    "bg-purple-500/10 text-purple-300 border-purple-500/20",
    "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    "bg-amber-500/10 text-amber-300 border-amber-500/20",
    "bg-rose-500/10 text-rose-300 border-rose-500/20",
    "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
  ];
  const index = (tag.length + tag.charCodeAt(0)) % styles.length;
  return styles[index];
};


const ProjectMedia = ({ item, isMobile = false }) => {
  if (item.type === 'video') {
    return (
      <iframe
        className={`w-full rounded-2xl shadow-inner bg-black border border-white/10 ${isMobile ? 'h-52 sm:h-64' : 'h-full'}`}
        src={`https://www.youtube.com/embed/${item.videoId}?mute=1&loop=1&playlist=${item.videoId}`}
        title={item.title}
        frameBorder="0"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    );
  }


  const hasImage = Boolean(item.image);

  return (
    <div className={`w-full rounded-2xl bg-slate-900 flex flex-col items-center justify-center border border-white/5 group relative overflow-hidden ${isMobile ? 'h-52 sm:h-64' : 'h-full'}`}>
      
       {!hasImage && <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />}
      
      <img 
        src={item.image || "/api/placeholder/800/600"} 
        alt={item.title}
            className={`w-full h-full object-cover transition-opacity duration-500 ${hasImage ? 'opacity-100' : 'opacity-60 group-hover:opacity-80'}`}
      />
      
      {!hasImage && (
        <div className="z-20 text-center p-6 absolute inset-0 flex flex-col items-center justify-center">
          <Layers className={`${isMobile ? 'w-8 h-8' : 'w-16 h-16'} text-slate-600 mb-2 mx-auto`} />
          {!isMobile && (
            <>
              <h3 className="text-xl font-bold text-slate-300">Project Screenshot</h3>
              <p className="text-sm text-slate-500 mt-2">Image Missing</p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

const StatusPill = ({ status }) => {
  let colorClass = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  let icon = <CheckCircle2 className="w-3 h-3 mr-1" />;

  if (status.includes("Ongoing")) {
    colorClass = "bg-amber-500/10 text-amber-400 border-amber-500/20";
    icon = <Clock className="w-3 h-3 mr-1" />;
  } else if (status.includes("Deployed") || status.includes("Winner")) {
    colorClass = "bg-blue-500/10 text-blue-400 border-blue-500/20";
    icon = <Zap className="w-3 h-3 mr-1" />;
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold border ${colorClass}`}>
      {icon} {status}
    </span>
  );
};

export default function Projects() {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    container: ref,
    offset: ["start start", "end end"], 
  });
  
  const cardLength = projectsData.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const cardsBreakpoints = projectsData.map((_, index) => index / cardLength);
    const closestBreakpointIndex = cardsBreakpoints.reduce((acc, breakpoint, index) => {
      const distance = Math.abs(latest - breakpoint);
      if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
        return index;
      }
      return acc;
    }, 0);
    setActiveCard(closestBreakpointIndex);
  });

  return (
    <section id="projects" className="py-20 bg-[#0a0f1a] flex justify-center w-full overflow-x-hidden">
      
      <div className="w-full max-w-[1400px] px-4 md:px-10 mx-auto">
        
        <motion.h2 
          className="text-4xl md:text-5xl font-black uppercase tracking-[0.2em] mb-12 md:mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 text-center break-words"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          Projects
        </motion.h2>

        <div 
            className="lg:h-[40rem] lg:overflow-y-auto grid grid-cols-1 lg:grid-cols-2 gap-x-12 rounded-md [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" 
            ref={ref}
        >
           <motion.div 
            className="div relative flex flex-col items-center lg:items-start w-full"
            variants={containerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="max-w-2xl w-full mx-auto lg:mx-0">
              {projectsData.map((item, index) => (
                <motion.div
                  key={index}
                  variants={slideInVariant}
                  viewport={{ once: true, amount: 0.2 }} 
                >
                  <div 
                    className={cn(
                      "my-6 lg:my-24 min-h-0 lg:min-h-[300px] flex flex-col justify-center bg-white/5 lg:bg-transparent p-5 lg:p-0 rounded-2xl lg:rounded-none border border-white/10 lg:border-none w-full transition-opacity duration-500",
                      activeCard === index ? "lg:opacity-100" : "lg:opacity-50 lg:blur-[1px]"
                    )}
                  >
                     <div className="mb-4">
                       <div className="flex flex-wrap items-center gap-2 mb-2">
                          <StatusPill status={item.status} />
                          {item.area.map((tag, i) => (
                             <span 
                               key={i} 
                               className={`text-[9px] md:text-[10px] px-2 py-0.5 rounded-md uppercase tracking-wider whitespace-nowrap border ${getTagStyle(tag)}`}
                             >
                               {tag}
                             </span>
                          ))}
                       </div>
                      <h2 className="text-xl md:text-3xl font-bold text-slate-100 mt-2 leading-tight">
                        {item.title}
                      </h2>
                    </div>

                     <div className="block lg:hidden w-full mb-5">
                       <ProjectMedia item={item} isMobile={true} />
                    </div>

                     <div className="text-sm md:text-lg text-slate-400 max-w-lg leading-relaxed">
                      {item.description}
                      
                      <p className="mt-4 text-xs md:text-sm text-slate-500 italic border-l-2 border-slate-700 pl-4">
                        {item.details}
                      </p>

                      <div className="mt-6">
                        <a 
                          href={item.link} 
                          target="_blank" 
                          rel="noreferrer"
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs md:text-sm transition-all duration-300 ${
                            activeCard === index 
                              ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/50" 
                              : "bg-slate-800 text-slate-500" 
                          }`}
                        >
                          {item.type === 'video' ? <Play className="w-3 h-3 md:w-4 md:h-4 fill-current" /> : <ExternalLink className="w-3 h-3 md:w-4 md:h-4" />}
                          {item.type === 'video' ? "Watch Demo" : "View Project"}
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              <div className="hidden lg:block h-[50vh]" />
            </div>
          </motion.div>

          <motion.div 
            className="hidden lg:block sticky top-10 h-[27rem] transform scale-90 origin-top"
            variants={slideInVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className={cn(
              "h-full w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#0f172a] relative transition-colors duration-500",
            )}>
               <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-emerald-500/10 pointer-events-none" />
               <div className="relative w-full h-full flex items-center justify-center p-2">
                  <ProjectMedia item={projectsData[activeCard]} isMobile={false} />
               </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};