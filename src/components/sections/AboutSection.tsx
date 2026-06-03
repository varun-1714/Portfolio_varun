"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, ChevronRight } from "lucide-react";

interface TimelineItem {
  _id?: string;
  title: string;
  organization: string;
  dateRange: string;
  description?: string;
  type: string;
}

export default function AboutSection({ 
  profile, 
  timelineItems 
}: { 
  profile: any; 
  timelineItems: TimelineItem[]; 
}) {
  const profileImage = profile?.profileImageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80";
  const aboutText = profile?.aboutText || "I'm a passionate Full Stack Developer and AI Enthusiast dedicated to building innovative, scalable, and premium digital solutions. I thrive at the intersection of creative design and complex backend architecture.";

  // Filter education and certifications from database items
  const educationItems = timelineItems?.filter(item => item.type === "education") || [];
  const certificationItems = timelineItems?.filter(item => item.type === "certification" || item.type === "training") || [];

  return (
    <section className="py-20 w-full relative" id="about">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[var(--color-accent)]/10 rounded-full blur-[100px] -translate-y-1/2" />
      
      <div className="flex flex-col lg:flex-row gap-16 items-start relative z-10">
        
        {/* Left: Image & Intro */}
        <div className="flex-1 w-full">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-4xl font-bold text-white">About Me</h2>
            <div className="h-1 flex-1 bg-gradient-to-r from-[var(--color-accent)] to-transparent rounded-full opacity-50" />
          </div>
          
          <div className="relative mb-8 max-w-xs mx-auto lg:mx-0 group">
             <div className="aspect-square rounded-full overflow-hidden glass p-2.5 relative flex items-center justify-center border border-white/10 hover:border-[var(--color-accent)]/50 hover:shadow-[0_0_35px_rgba(196,248,255,0.25)] transition-all duration-500 cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-accent)]/10 to-[var(--color-dark-bg)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 rounded-full" />
                <div className="w-full h-full bg-[#111] rounded-full overflow-hidden relative flex items-center justify-center shadow-inner shadow-black/50">
                   <img 
                     src={profileImage} 
                     alt="Profile" 
                     className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500" 
                   />
                </div>
             </div>
             {/* Decorative glowing orb */}
             <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-[var(--color-accent)]/10 rounded-full blur-[30px] opacity-60 z-0 pointer-events-none" />
          </div>

          <p className="text-gray-300 text-lg leading-relaxed mb-8 whitespace-pre-wrap">
            {aboutText}
          </p>

          <a href="#experience" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:shadow-[0_0_15px_rgba(196,248,255,0.3)] transition-all duration-300 text-white font-medium group">
            See My Journey
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Right: Education & Certifications Timeline */}
        <div className="flex-1 w-full">
          <div className="glass-card rounded-3xl p-8 lg:p-10 border border-white/5">
            
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <GraduationCap className="text-[var(--color-accent)]" />
              Education Journey
            </h3>
            
            <div className="relative pl-8 border-l border-white/10 space-y-10">
              {educationItems.length > 0 ? (
                educationItems.map((item, idx) => (
                  <div key={item._id || idx} className="relative">
                    <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-[#031420] border-2 border-[var(--color-accent)] flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
                    </div>
                    <span className="text-[var(--color-accent)] text-sm font-bold tracking-wider uppercase mb-1 block">
                      {item.dateRange}
                    </span>
                    <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-gray-400">{item.organization}</p>
                    {item.description && <p className="text-gray-500 text-sm mt-2 leading-relaxed">{item.description}</p>}
                  </div>
                ))
              ) : (
                <div className="relative">
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-[#031420] border-2 border-[var(--color-accent)] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
                  </div>
                  <span className="text-[var(--color-accent)] text-sm font-bold tracking-wider uppercase mb-1 block">2022 – 2026</span>
                  <h4 className="text-xl font-bold text-white mb-1">B.Tech CSE (AI & Data Science)</h4>
                  <p className="text-gray-400">Shri Vishnu College of Engineering for Women</p>
                </div>
              )}
            </div>

            <h3 className="text-2xl font-bold text-white mb-8 mt-12 flex items-center gap-3">
              <Award className="text-[var(--color-accent)]" />
              Certifications & Training
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certificationItems.length > 0 ? (
                certificationItems.map((cert, idx) => (
                  <div key={cert._id || idx} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[var(--color-accent)]/50 transition-colors">
                    <div className="text-[var(--color-accent)] mt-0.5">
                      {cert.type === "training" ? <Terminal size={16} /> : <BookOpen size={16} />}
                    </div>
                    <div>
                      <span className="text-gray-300 font-medium block text-sm leading-snug">{cert.title}</span>
                      <span className="text-gray-500 text-xs block mt-0.5">{cert.organization}</span>
                    </div>
                  </div>
                ))
              ) : (
                [
                  { title: "French A1", icon: <BookOpen size={16} /> },
                  { title: "Python Training", icon: <Terminal size={16} /> },
                  { title: "Data Structures", icon: <Terminal size={16} /> },
                  { title: "Java OOPs", icon: <Terminal size={16} /> },
                ].map((cert, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[var(--color-accent)]/50 transition-colors">
                    <div className="text-[var(--color-accent)]">{cert.icon}</div>
                    <span className="text-gray-300 font-medium">{cert.title}</span>
                  </div>
                ))
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

function Terminal(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5"></polyline>
      <line x1="12" y1="19" x2="20" y2="19"></line>
    </svg>
  );
}
