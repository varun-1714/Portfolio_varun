"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, GraduationCap, Award, BookOpen, Layers } from "lucide-react";

interface TimelineItem {
  _id?: string;
  title: string;
  organization: string;
  dateRange: string;
  description?: string;
  type: 'experience' | 'education' | 'certification' | 'training' | 'award';
  order: number;
}

export default function ExperienceTimeline({ items = [] }: { items: TimelineItem[] }) {
  const [activeTab, setActiveTab] = useState<string>("all");

  const tabOptions = [
    { id: "all", label: "All Items", icon: <Layers size={16} /> },
    { id: "experience", label: "Work Experience", icon: <Briefcase size={16} /> },
    { id: "education", label: "Education", icon: <GraduationCap size={16} /> },
    { id: "certifications", label: "Certifications", icon: <Award size={16} /> },
    { id: "milestones", label: "Milestones & Awards", icon: <BookOpen size={16} /> },
  ];

  // Map item types to tabs
  const getFilteredItems = () => {
    if (activeTab === "all") return items;
    if (activeTab === "experience") {
      return items.filter(item => item.type === "experience" || (item.type as string) === "internship");
    }
    if (activeTab === "education") {
      return items.filter(item => item.type === "education");
    }
    if (activeTab === "certifications") {
      return items.filter(item => item.type === "certification" || item.type === "training");
    }
    if (activeTab === "milestones") {
      return items.filter(item => item.type === "award");
    }
    return items;
  };

  const filteredItems = getFilteredItems();

  // Helper to resolve dynamic icons per type
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "education":
        return <GraduationCap size={18} className="text-black" />;
      case "certification":
      case "training":
        return <Award size={18} className="text-black" />;
      case "award":
        return <BookOpen size={18} className="text-black" />;
      default:
        return <Briefcase size={18} className="text-black" />;
    }
  };

  // Fallback defaults if no items added in DB
  const displayItems = (items.length > 0 ? filteredItems : (activeTab === "all" ? [
    {
      title: "Full Stack Developer Intern",
      organization: "Tech Innovations Inc.",
      dateRange: "May 2025 – Aug 2025",
      description: "Developed and maintained full-stack web applications using React and Node.js. Improved database query efficiency by 30%.",
      type: "experience" as const,
      order: 0
    },
    {
      title: "1st Place Winner",
      organization: "National AI Innovation Challenge",
      dateRange: "March 2026",
      description: "Built a machine learning model to predict healthcare outcomes. Competed against 50+ teams nationwide.",
      type: "award" as const,
      order: 1
    },
    {
      title: "Open Source Contributor",
      organization: "GitHub Community",
      dateRange: "Jan 2024 – Present",
      description: "Regular contributor to various open source React and Next.js libraries. Created extensive documentation and fixed critical bugs.",
      type: "experience" as const,
      order: 2
    }
  ].filter(item => {
    if (activeTab === "all") return true;
    if (activeTab === "experience") return item.type === "experience";
    if (activeTab === "milestones") return item.type === "award";
    return false;
  }) : [])) as TimelineItem[];

  return (
    <section className="py-20 w-full relative" id="experience">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-accent)]/5 rounded-full blur-[120px] -translate-y-1/2" />
      
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-4xl font-bold text-white mb-4">Experience & Milestones</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A timeline of my professional journey, internships, awards, and major achievements.
        </p>
      </div>

      {/* Tabs Filter Bar */}
      <div className="flex flex-wrap justify-center gap-3 mb-16 relative z-10 max-w-4xl mx-auto px-4">
        {tabOptions.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border cursor-pointer ${
              activeTab === tab.id
                ? "bg-[var(--color-accent)] text-black border-[var(--color-accent)] shadow-[0_0_15px_rgba(196,248,255,0.4)]"
                : "bg-black/40 text-gray-300 border-white/10 hover:bg-white/5 hover:text-white"
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10 px-4">
        {displayItems.length > 0 && (
          /* Central Line */
          <div className="absolute left-6 md:left-1/2 top-2 bottom-2 w-[2px] bg-white/10 transform md:-translate-x-1/2" />
        )}

        <div className="space-y-12">
          <AnimatePresence mode="popLayout">
            {displayItems.length > 0 ? (
              displayItems.map((exp, idx) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={exp._id || idx} 
                  className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot with Icon inside */}
                  <div className="absolute left-[15px] md:left-1/2 w-8 h-8 rounded-full bg-[var(--color-accent)] shadow-[0_0_15px_rgba(196,248,255,0.6)] transform -translate-x-1/2 z-20 flex items-center justify-center border border-black/10">
                    {getTypeIcon(exp.type)}
                  </div>

                  {/* Content Box */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${idx % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'}`}>
                    <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-[var(--color-accent)]/30 hover:shadow-[0_0_20px_rgba(196,248,255,0.15)] transition-all duration-300 inline-block w-full text-left">
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                        <span className="text-[var(--color-accent)] text-xs font-bold tracking-wider uppercase bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                          {exp.type}
                        </span>
                        <span className="text-gray-400 text-xs font-medium">{exp.dateRange}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-1 leading-snug">{exp.title}</h3>
                      <h4 className="text-gray-300 font-semibold mb-4 text-sm">{exp.organization}</h4>
                      {exp.description && (
                        <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-wrap">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center text-gray-500 py-12"
              >
                No accomplishments found in this category. Update your timeline via the admin dashboard!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
