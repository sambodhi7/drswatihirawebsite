import React from 'react'
import  {Timeline,
  TimelineItem,
  TimelineHeader,
  TimelineTime,
  TimelineTitle,
  TimelineDescription,} from './timeline';

export default function Education() {

   
  return (
   <section id="Education" className="py-20 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-black uppercase tracking-widest mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
        Education
      </h2>

      <Timeline>
       
        <TimelineItem>
          <TimelineHeader>
            <TimelineTime className="bg-blue-600 text-white border-none">
              2017
            </TimelineTime>
            <TimelineTitle className="text-white text-lg ">
              Ph.D. in Data Mining
            </TimelineTitle>
          </TimelineHeader>
          <TimelineDescription className="text-gray-400 text-sm">
            Visvesvaraya National Institute of Technology (VNIT), Nagpur
          </TimelineDescription>
        </TimelineItem>

       
        <TimelineItem>
          <TimelineHeader>
            <TimelineTime className="bg-emerald-600 text-white border-none">
                2009-2011
            </TimelineTime>
            <TimelineTitle className="text-white text-lg">
               M.Tech In Computer Science and Engineering
            </TimelineTitle>
          </TimelineHeader>
          <TimelineDescription className="text-gray-400 text-sm">
            Devi Ahilya Vishwa Vidyalaya (DAVV), Indore
          </TimelineDescription>
        </TimelineItem>
      </Timeline>
    </section>
  )
}
