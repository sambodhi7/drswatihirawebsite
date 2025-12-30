import React from 'react';
import { 
  Timeline, 
  TimelineItem, 
  TimelineHeader, 
  TimelineTime, 
  TimelineTitle, 
  TimelineDescription 
} from '@/components/timeline';
import { cn } from '@/lib/utils';

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Assistant Professor",
      institution: "Indian Institute of Information Technology (IIIT) Nagpur",
      duration: "AUGUST 2024 – PRESENT",
    },
    {
      title: "Assistant Professor",
      institution: "Shri Ramdeobaba College of Engineering and Management (RCOEM), Nagpur",
      duration: "JULY 2016 – JULY 2024",
    },
    {
      title: "Research Scholar (Full-Time)",
      institution: "Visvesvaraya National Institute of Technology (VNIT), Nagpur",
      duration: "JANUARY 2011 – JUNE 2016",
    },
    {
      title: "Adjunct Assistant Professor",
      institution: "Shri Ramdeobaba College of Engineering and Management (RCOEM), Nagpur",
      duration: "AUGUST 2011 – DECEMBER 2011",
    },
    {
      title: "Research Intern",
      institution: "Computer Centre, RRCAT, Indore",
      duration: "MAY 2010 – MAY 2011",
    }
  ];

  return (
     <section id="Experience" className="py-20 px-6 max-w-4xl mx-auto">
       <h2 className="text-3xl font-black uppercase tracking-widest mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
        Experiecne
      </h2>
      <Timeline>
        {experiences.map((exp, index) => {
          const isEven = index % 2 === 0;
          const activeClass = isEven 
            ? "!bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.3)]" 
            : "!bg-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.3)]";

          return (
         
            <TimelineItem key={index} className="">
              <TimelineHeader>
               
                <TimelineTime 
                  variant="secondary"
                  className={cn(
                    "rounded-full text-white! border-none! !h-8 !w-[180px] !text-[10px] font-bold sm:!-ml-14", 
                    activeClass
                  )}
                >
                  {exp.duration}
                </TimelineTime>
                
               
                <TimelineTitle className="text-white text-lg ">
                  {exp.title}
                </TimelineTitle>
              </TimelineHeader>
              
              <TimelineDescription className="text-slate-400 mt-1 text-sm">
                {exp.institution}
              </TimelineDescription>
            </TimelineItem>
          );
        })}
      </Timeline>
    </section>
  );
};

export default ExperienceSection;