"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";

const banners = [
  { id: 1, title: "Internship Achievement", desc: "Completed Summer Internship at Top Tech Co.", date: "Aug 2025" },
  { id: 2, title: "AWS Certification", desc: "Achieved AWS Certified Solutions Architect", date: "Jan 2026" },
  { id: 3, title: "Hackathon Winner", desc: "1st Place at National AI Innovation Challenge", date: "Mar 2026" },
];

export default function Carousels({ projects }: { projects: any[] }) {
  const currentProjects = projects?.length > 0 
    ? projects.filter(p => !p.featured).slice(0, 5) 
    : [
        { 
          id: 1, 
          title: "Stock Market Prediction", 
          desc: "ML & Deep Learning models for predicting market trends.", 
          stack: ["Python", "TensorFlow", "React"], 
          progress: 85,
          link: "#"
        },
        { 
          id: 2, 
          title: "Innovation Challenge Hub", 
          desc: "A platform for hosting and managing corporate hackathons.", 
          stack: ["Next.js", "MongoDB", "Tailwind"], 
          progress: 60,
          link: "#"
        },
      ];
  const [bannerIndex, setBannerIndex] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);

  const nextBanner = () => setBannerIndex((prev) => (prev + 1) % banners.length);
  const prevBanner = () => setBannerIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));

  const nextProject = () => setProjectIndex((prev) => (prev + 1) % currentProjects.length);
  const prevProject = () => setProjectIndex((prev) => (prev === 0 ? currentProjects.length - 1 : prev - 1));

  return (
    <section className="py-20 w-full" id="highlights">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Promotional Banner Carousel */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="w-2 h-8 bg-[var(--color-accent)] rounded-full block"></span>
              Highlights
            </h3>
            <div className="flex gap-2">
              <button onClick={prevBanner} className="p-2 rounded-full glass hover:bg-white/10 text-white transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextBanner} className="p-2 rounded-full glass hover:bg-white/10 text-white transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="relative h-64 w-full overflow-hidden rounded-2xl glass-card border-white/10 group">
            <AnimatePresence mode="wait">
              <motion.div
                key={bannerIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 p-8 flex flex-col justify-center bg-gradient-to-br from-[var(--color-accent)]/10 to-transparent"
              >
                <span className="text-[var(--color-accent)] font-mono text-sm mb-2">{banners[bannerIndex].date}</span>
                <h4 className="text-3xl font-bold text-white mb-4">{banners[bannerIndex].title}</h4>
                <p className="text-gray-300 text-lg max-w-md">{banners[bannerIndex].desc}</p>
              </motion.div>
            </AnimatePresence>
            
            {/* Carousel Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {banners.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${idx === bannerIndex ? "w-6 bg-[var(--color-accent)]" : "w-1.5 bg-white/20"}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Current Projects Carousel */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <span className="w-2 h-8 bg-[var(--color-dark-surface)] rounded-full block"></span>
              In Development
            </h3>
            <div className="flex gap-2">
              <button onClick={prevProject} className="p-2 rounded-full glass hover:bg-white/10 text-white transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextProject} className="p-2 rounded-full glass hover:bg-white/10 text-white transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="relative h-64 w-full overflow-hidden rounded-2xl glass-card border-white/10 group">
            <AnimatePresence mode="wait">
              <motion.div
                key={projectIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 p-8 flex flex-col justify-between bg-gradient-to-bl from-neon-purple/10 to-transparent"
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-2xl font-bold text-white">{currentProjects[projectIndex].title}</h4>
                    <Link href={currentProjects[projectIndex].link || currentProjects[projectIndex].githubLink || "#"} className="text-gray-400 hover:text-[var(--color-accent)] transition-colors">
                      <ExternalLink size={20} />
                    </Link>
                  </div>
                  <p className="text-gray-400 mb-4">{currentProjects[projectIndex].desc || currentProjects[projectIndex].description}</p>
                  
                  <div className="flex gap-2 flex-wrap mb-4">
                    {(currentProjects[projectIndex].stack || currentProjects[projectIndex].categoryTags || []).map((tech: string, idx: number) => (
                      <span key={idx} className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <div className="flex justify-between text-xs text-gray-400 mb-2">
                    <span>Progress</span>
                    <span>{currentProjects[projectIndex].progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${currentProjects[projectIndex].progress}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full bg-[var(--color-dark-surface)] rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
