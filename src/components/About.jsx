
'use client';
import React from 'react'
import { motion } from 'framer-motion'
import { containerVariant, slideInVariant } from '../lib/animation'
import Education from './Education'
import ExperienceSection from './ExperienceSection'

const slideRightVariant = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 1.2, ease: 'easeOut' } },
}

export default function About() {
  return (
    <section id="about" className="min-h-screen w-full flex flex-col items-center py-20 bg-[#0a0f1a] text-gray-100">
      <h2 className="text-5xl font-black uppercase tracking-[0.2em] mb-5 text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-emerald-400">
        About Me
      </h2>
 
      <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-20 w-full max-w-350 px-10 items-start"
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
    </section>
  )
}