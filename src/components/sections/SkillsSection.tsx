"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function SkillsSection({ skills }: { skills: any[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const displaySkills = skills?.length > 0 ? skills : [
    { name: "Java", percentage: 90 },
    { name: "Python", percentage: 88 },
    { name: "React / Next.js", percentage: 85 },
    { name: "Spring Boot", percentage: 85 },
  ];

  return (
    <section className="py-20 w-full relative" id="skills" ref={ref}>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[var(--color-dark-surface)]/10 rounded-full blur-[100px] -translate-y-1/2" />
      
      <div className="relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Technical Proficiency</h2>
          <p className="text-gray-400 max-w-2xl">
            A comprehensive overview of my technical skills and toolstack. 
            Constantly learning and adapting to new technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10 max-w-5xl mx-auto">
          {displaySkills.map((skill, index) => (
            <div key={index} className="w-full">
              <div className="flex justify-between items-end mb-2">
                <span className="text-white font-medium text-lg">{skill.name}</span>
                <span className="text-gray-400 text-sm">{skill.percentage}%</span>
              </div>
              
              <div className="h-3 w-full bg-[#111] rounded-full overflow-hidden border border-white/5 relative glass">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.percentage}%` } : { width: 0 }}
                  transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-dark-bg)] relative overflow-hidden`}
                >
                  {/* Glowing inner effect */}
                  <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/30 blur-sm translate-x-1/2" />
                </motion.div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Decorative elements */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto opacity-60">
           <div className="p-4 rounded-2xl glass-card border-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer">
             Frontend Development
           </div>
           <div className="p-4 rounded-2xl glass-card border-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer">
             Backend Architecture
           </div>
           <div className="p-4 rounded-2xl glass-card border-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer">
             Database Design
           </div>
           <div className="p-4 rounded-2xl glass-card border-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer">
             Cloud Deployments
           </div>
        </div>
      </div>
    </section>
  );
}
