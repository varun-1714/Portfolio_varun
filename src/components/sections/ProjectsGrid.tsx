"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code, Folder, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function ProjectsGrid({ projects }: { projects: any[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Fallback if no projects exist
  const displayProjects = projects?.length > 0 ? projects.filter(p => p.featured).slice(0, 6) : [
    {
      title: "Stock Market Prediction",
      description: "Machine Learning and Deep Learning models built to forecast stock market trends with high accuracy.",
      categoryTags: ["Python", "TensorFlow", "React", "FastAPI"],
      githubLink: "#",
      liveLink: "#",
      featured: true,
    },
    {
      title: "Dear Diary UI/UX",
      description: "Premium, glassmorphic UI/UX design for a modern journaling application focusing on mental health tracking.",
      categoryTags: ["Figma", "UI/UX", "Prototyping"],
      githubLink: "#",
      liveLink: "#",
      featured: true,
    },
    {
      title: "Innovation Challenge Hub",
      description: "A centralized platform to manage, host, and participate in corporate innovation challenges and hackathons.",
      categoryTags: ["Next.js", "Node.js", "MongoDB"],
      githubLink: "#",
      liveLink: "#",
      featured: true,
    }
  ];

  return (
    <section className="py-20 w-full" id="projects">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-bold text-white mb-4 flex items-center gap-3">
            <span className="w-2 h-8 bg-[var(--color-accent)] rounded-full block"></span>
            Featured Projects
          </h2>
          <p className="text-gray-400 max-w-xl">
            A selection of my best work across web development, machine learning, and UI/UX design.
          </p>
        </div>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="text-[var(--color-accent)] hover:text-white transition-colors mt-4 md:mt-0 flex items-center gap-2 group">
          View Full Archive
          <motion.span className="group-hover:translate-x-1 transition-transform inline-block">→</motion.span>
        </a>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-3">
          {["All Projects", "Web Development", "Mobile Apps", "AI & ML", "Backend"].map((filter, i) => (
            <button key={i} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${i === 0 ? "bg-[#1d1638] text-[#8b5cf6] border border-[#8b5cf6]/30 flex items-center gap-2" : "bg-[#11131f] text-gray-400 border border-white/5 hover:bg-white/5 flex items-center gap-2"}`}>
              {i === 0 && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>}
              {i === 1 && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="12" x="3" y="4" rx="2" ry="2"/><line x1="2" x2="22" y1="20" y2="20"/></svg>}
              {i === 2 && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>}
              {i === 3 && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>}
              {i === 4 && <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>}
              {filter}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400 bg-[#11131f] border border-white/5 rounded-xl px-4 py-2 cursor-pointer hover:bg-white/5 transition-colors">
          Sort By <span className="text-white ml-1 font-medium">Latest</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1"><path d="m6 9 6 6 6-6"/></svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayProjects.map((project, idx) => {
          const hasImage = !!project.imageUrl;
          const liveUrl = project.liveLink && project.liveLink !== "#" ? (project.liveLink.startsWith('http') ? project.liveLink : `https://${project.liveLink}`) : null;
          const githubUrl = project.githubLink && project.githubLink !== "#" ? (project.githubLink.startsWith('http') ? project.githubLink : `https://${project.githubLink}`) : null;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#0f111a] rounded-2xl border border-white/5 overflow-hidden group transition-all duration-300 flex flex-col h-full p-4"
            >
              {/* Image Section (Inset with rounded corners) */}
              <div className="relative w-full h-48 bg-black rounded-xl overflow-hidden mb-5">
                {hasImage ? (
                  <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                ) : (
                  <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center">
                    <Folder className="text-blue-500 opacity-50" size={48} />
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f111a]/80 via-transparent to-transparent opacity-80" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex justify-between items-start pointer-events-none z-10">
                  {project.featured && (
                    <span className="bg-[#10b981] text-white text-[10px] font-bold px-2.5 py-1 rounded-md">
                      Featured
                    </span>
                  )}
                  {project.projectType && (
                    <span className="bg-[#6366f1] text-white text-[10px] font-bold px-2.5 py-1 rounded-md ml-auto">
                      {project.projectType}
                    </span>
                  )}
                </div>

                {/* Play Button Overlay */}
                {liveUrl && (
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <a href={liveUrl} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-[#3b82f6]/90 border-2 border-[#60a5fa]/50 text-white flex items-center justify-center backdrop-blur-sm hover:scale-110 hover:bg-[#2563eb] transition-all shadow-[0_0_20px_rgba(59,130,246,0.6)]" aria-label="Live Demo">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="ml-1"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                    </a>
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="flex flex-col flex-grow relative z-10 px-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors pr-4">
                    {project.title}
                  </h3>
                  {liveUrl && (
                    <a href={liveUrl} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors mt-1">
                       <ExternalLink size={16} />
                    </a>
                  )}
                </div>
                
                <p className="text-gray-400 text-[13px] mb-5 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.categoryTags?.map((tag: string, tIdx: number) => {
                    const tagLower = tag.toLowerCase();
                    const isBlue = tagLower.includes('react') || tagLower.includes('python') || tagLower.includes('pandas');
                    const isGreen = tagLower.includes('node') || tagLower.includes('mongo') || tagLower.includes('express') || tagLower.includes('scikit');
                    const isYellow = tagLower.includes('tensor') || tagLower.includes('chart') || tagLower.includes('java');
                    const isPurple = tagLower.includes('socket') || tagLower.includes('next');
                    
                    let tagBg = "bg-[#1a1d2d]";
                    let tagColor = "text-gray-300";
                    if (isBlue) { tagBg = "bg-[#101a2e]"; tagColor = "text-blue-400"; }
                    else if (isGreen) { tagBg = "bg-[#0d2116]"; tagColor = "text-green-400"; }
                    else if (isYellow) { tagBg = "bg-[#25200c]"; tagColor = "text-yellow-500"; }
                    else if (isPurple) { tagBg = "bg-[#1d122b]"; tagColor = "text-purple-400"; }

                    return (
                      <span key={tIdx} className={`text-[11px] font-medium ${tagColor} ${tagBg} px-2.5 py-1 rounded`}>
                        {tag}
                      </span>
                    );
                  })}
                </div>

                {/* Bottom Action Buttons */}
                <div className="flex gap-3 mt-auto">
                  <a href={liveUrl || "#"} target={liveUrl ? "_blank" : "_self"} rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/10 text-gray-300 hover:text-white hover:border-blue-500 hover:bg-blue-500/10 transition-all text-[13px] font-medium">
                    Live Demo <ExternalLink size={14} />
                  </a>
                  <a href={githubUrl || "#"} target={githubUrl ? "_blank" : "_self"} rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-white/10 text-gray-300 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all text-[13px] font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <div className="flex justify-center mt-12">
        <button className="flex items-center gap-2 px-8 py-3 rounded-full border border-purple-500/50 hover:border-purple-400 bg-[#1d1638] hover:bg-[#281d4f] transition-colors text-white font-medium">
          View All Projects <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
