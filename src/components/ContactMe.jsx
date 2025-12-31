"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Mail, Phone, MapPin, Copy, Check, 
  Linkedin, Globe, ExternalLink, Building2, 
  ArrowUpRight, School 
} from "lucide-react";
import { cn } from "@/lib/utils";


const containerVariant = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};


const contactInfo = {
  name: "Dr. Swati Hira",
  role: "Assistant Professor",
  dept: "Computer Science & Engineering",
  institute: "Indian Institute of Information Technology (IIIT) Nagpur",
  location: "Nagpur, Maharashtra, India",
  emails: [
    { label: "Official Work", value: "shira@iiitn.ac.in", primary: true },
    { label: "Personal", value: "swati.hira@gmail.com", primary: false }
  ],
  phone: "+91 9921589563"
};

const socialLinks = [
  { 
    name: "LinkedIn", 
    icon: <Linkedin size={20} />, 
    url: "https://www.linkedin.com/in/dr-swati-hira-64872a19/", 
    color: "hover:text-blue-400 hover:border-blue-500/30" 
  },
  { 
    name: "Google Scholar", 
    icon: <Globe size={20} />, 
    url: "https://scholar.google.com/citations?user=l-8y7TMAAAAJ&hl=en", 
    color: "hover:text-emerald-400 hover:border-emerald-500/30" 
  },
  { 
    name: "IIITN Profile", 
    icon: <School size={20} />, 
    url: "https://www.iiitn.ac.in/faculty/103", 
    color: "hover:text-orange-400 hover:border-orange-500/30" 
  }
];


const ContactAction = ({ icon, label, value, type = "copy", href }) => {
  const [copied, setCopied] = useState(false);

  const handleAction = () => {
    if (type === "copy") {
      navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const Wrapper = href ? "a" : "div";
  const props = href ? { href, target: "_blank", rel: "noopener noreferrer" } : { onClick: handleAction };

  return (
    <Wrapper 
      {...props}
      className="group relative flex items-center justify-between p-5 rounded-2xl bg-[#131b2c] border border-white/5 hover:border-blue-500/30 hover:bg-[#1a243a] transition-all cursor-pointer overflow-hidden"
    >
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex items-center gap-4">
        <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
          {icon}
        </div>
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">{label}</p>
          <p className="text-sm md:text-base font-medium text-slate-200 group-hover:text-white transition-colors font-mono">
            {value}
          </p>
        </div>
      </div>

      <div className="pl-4 text-slate-500 group-hover:text-blue-400 transition-colors">
        {type === "copy" ? (
          copied ? <Check size={20} className="text-emerald-400" /> : <Copy size={20} />
        ) : (
          <ArrowUpRight size={20} />
        )}
      </div>
    </Wrapper>
  );
};


const ProfileCard = () => (
  <motion.div 
    variants={itemVariant}
    className="relative p-8 rounded-[2rem] bg-gradient-to-br from-[#1a2333] to-[#0f1623] border border-white/10 shadow-2xl overflow-hidden group"
  >
    
    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10 group-hover:bg-blue-500/20 transition-all duration-500" />
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10" />

    <div className="relative z-10 flex flex-col h-full">
      
      <div className="flex justify-between items-start mb-8">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
           <Building2 size={32} className="text-blue-400" />
        </div>
        <div className="px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest">
           Available
        </div>
      </div>

    
      <div className="mt-auto">
        <h3 className="text-3xl font-black text-white mb-2">{contactInfo.name}</h3>
        <p className="text-lg text-blue-400 font-medium mb-1">{contactInfo.role}</p>
        <p className="text-sm text-slate-400 mb-6">{contactInfo.dept}</p>
        
        <div className="h-px w-full bg-white/10 mb-6" />
        
        <div className="space-y-3">
           <div className="flex items-start gap-3 text-slate-300 text-sm">
              <Building2 size={16} className="mt-1 shrink-0 text-slate-500" />
              <span>{contactInfo.institute}</span>
           </div>
           <div className="flex items-start gap-3 text-slate-300 text-sm">
              <MapPin size={16} className="mt-1 shrink-0 text-slate-500" />
              <span>{contactInfo.location}</span>
           </div>
        </div>
      </div>
    </div>
  </motion.div>
);

export default function ContactMe() {
  return (
    <section id="contact" className="min-h-screen py-24 bg-[#0a0f1a] text-slate-200 flex items-center relative overflow-hidden">
      
    
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        
      
        <div className="mb-16 text-center md:text-left">
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="text-5xl font-black text-white tracking-tight mb-4"
           >
             Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Touch</span>
           </motion.h2>
           <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             className="text-slate-400 max-w-xl"
           >
             Reach out for research collaborations, academic inquiries, or consulting opportunities.
           </motion.p>
        </div>

        <motion.div 
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12"
        >
          
          
          <div className="lg:col-span-2 h-full">
             <ProfileCard />
          </div>

          
          <div className="lg:col-span-3 flex flex-col justify-center gap-6">
             
            
             <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1 mb-2">Email Addresses</h4>
                {contactInfo.emails.map((email, i) => (
                   <motion.div key={i} variants={itemVariant}>
                      <ContactAction 
                         icon={<Mail size={20} />}
                         label={email.label}
                         value={email.value}
                         type="copy"
                      />
                   </motion.div>
                ))}
             </div>

             
             <div className="space-y-4 mt-2">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1 mb-2">Mobile</h4>
                <motion.div variants={itemVariant}>
                   <ContactAction 
                      icon={<Phone size={20} />}
                      label="Direct Line"
                      value={contactInfo.phone}
                      href={`tel:${contactInfo.phone}`} 
                      type="link"
                   />
                </motion.div>
             </div>

            
             <div className="space-y-4 mt-4">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1 mb-2">Connect Online</h4>
                <motion.div variants={itemVariant} className="flex flex-wrap gap-3">
                   {socialLinks.map((link, i) => (
                      <a 
                        key={i} 
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-4 rounded-xl bg-[#131b2c] border border-white/5 text-slate-400 transition-all duration-300 ${link.color}`}
                        title={link.name}
                      >
                        {link.icon}
                      </a>
                   ))}
                </motion.div>
             </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}