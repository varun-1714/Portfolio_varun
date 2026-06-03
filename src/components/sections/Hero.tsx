"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal, ArrowRight, MessageSquare } from "lucide-react";

const roles = [
  "Software Developer",
  "Full Stack Engineer",
  "Java Developer",
  "Cloud Enthusiast",
  "AI Engineer"
];

export default function Hero({ profile, banners }: { profile: any, banners?: any[] }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 50 : 150;

    const typeTimeout = setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setTypedText(
          currentRole.substring(0, typedText.length + (isDeleting ? -1 : 1))
        );
      }
    }, typingSpeed);

    return () => clearTimeout(typeTimeout);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--color-accent)]/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--color-dark-surface)]/20 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[var(--color-accent)]/50 shadow-[0_0_15px_rgba(172,200,162,0.3)] text-[var(--color-accent)] text-sm font-medium mb-6"
          >
            <Terminal size={16} />
            <span>Hello, World!</span>
          </motion.div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white text-glow-accent">
            I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-accent)] to-cyan-200">{profile?.name || "Your Name"}</span>
          </h1>
          
          <div className="h-12 sm:h-16 mb-6 flex items-center justify-center lg:justify-start">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-300">
              <span className="text-glow-accent">{typedText}</span>
              <span className="animate-pulse ml-1 inline-block w-[3px] h-[1em] bg-[var(--color-accent)] align-middle shadow-[0_0_10px_rgba(172,200,162,0.8)]" />
            </h2>
          </div>

          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            {profile?.heroText || "Building premium, futuristic digital experiences. Specialized in highly scalable full-stack applications with beautiful, dynamic user interfaces."}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a href="#projects" className="w-full sm:w-auto px-8 py-4 rounded-full bg-[var(--color-accent)] text-black font-bold text-lg hover:shadow-[0_0_25px_rgba(196,248,255,0.5)] hover:scale-[1.03] transition-all duration-300 flex items-center justify-center gap-2 group">
              Explore My Work
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 rounded-full glass border border-white/10 text-white font-bold text-lg hover:bg-[var(--color-dark-surface)]/30 hover:border-[var(--color-accent)] hover:shadow-[0_0_20px_rgba(196,248,255,0.2)] transition-all duration-300 flex items-center justify-center gap-2">
              Let's Connect
              <MessageSquare size={20} />
            </a>
          </div>
        </motion.div>

        {/* Right Content - Media Carousel */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex-1 w-full max-w-lg hidden lg:block"
        >
          {banners && banners.length > 0 ? (
            <div className="relative w-full aspect-[4/5] glass-card rounded-2xl border border-neon-purple/50 shadow-[0_0_40px_rgba(26,37,23,0.3)] overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-500">
               <motion.div
                 animate={{ y: ["0%", "-50%"] }}
                 transition={{ ease: "linear", duration: banners.length * 8, repeat: Infinity }}
                 className="flex flex-col gap-4 p-4 h-[200%]"
               >
                 {[...banners, ...banners].map((banner: any, idx: number) => {
                   const isYoutube = banner.mediaUrl?.includes('youtube.com') || banner.mediaUrl?.includes('youtu.be');
                   
                   return (
                     <div key={idx} className="block w-full h-64 flex-shrink-0 relative rounded-xl overflow-hidden shadow-[0_0_10px_rgba(26,37,23,0.2)] border-2 border-white/5 hover:border-neon-purple hover:shadow-[0_0_25px_#8B004A] bg-black group transition-all duration-300">
                       
                       {/* Absolute click interceptor */}
                       {banner.targetUrl && (
                         <a 
                           href={banner.targetUrl.startsWith('http') ? banner.targetUrl : `https://${banner.targetUrl}`} 
                           target="_blank" 
                           rel="noreferrer" 
                           className="absolute inset-0 z-30 cursor-pointer" 
                           aria-label="Open link" 
                         />
                       )}

                       {banner.isVideo && !isYoutube ? (
                         <video 
                           src={banner.mediaUrl} 
                           poster={banner.thumbnailUrl}
                           autoPlay muted loop playsInline 
                           className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                         />
                       ) : (
                         <img 
                           src={banner.thumbnailUrl || banner.mediaUrl} 
                           alt={banner.title} 
                           className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                         />
                       )}
                       
                       <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform z-10 pointer-events-none">
                         <p className="text-white font-bold text-lg text-glow-accent">{banner.title}</p>
                       </div>
                     </div>
                   );
                 })}
               </motion.div>
               {/* Fade edges */}
               <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#050505] to-transparent pointer-events-none" />
               <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
            </div>
          ) : (
            <div className="relative w-full aspect-square glass-card rounded-2xl p-6 border border-white/10 transform rotate-3 hover:rotate-0 transition-transform duration-500 overflow-hidden">
               <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/10">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-[var(--color-accent)]" />
               </div>
               <pre className="text-sm font-mono text-gray-300 overflow-hidden">
                 <code className="block text-[var(--color-accent)] mb-2">const developer = {"{"}</code>
                 <code className="block ml-4 text-white">name: <span className="text-[var(--color-accent)]">"{profile?.name || "Your Name"}"</span>,</code>
                 <code className="block ml-4 text-white">skills: [<span className="text-[var(--color-accent)]">"React"</span>, <span className="text-[var(--color-accent)]">"Next.js"</span>, <span className="text-[var(--color-accent)]">"Node.js"</span>],</code>
                 <code className="block ml-4 text-white">passionate: <span className="text-[var(--color-accent)]">true</span>,</code>
                 <code className="block ml-4 text-white">mission: <span className="text-[var(--color-accent)]">"Build the future"</span></code>
                 <code className="block text-[var(--color-accent)] mt-2">{"}"};</code>
                 <br />
                 <code className="block text-[var(--color-accent)]">developer.initialize();</code>
               </pre>
               <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[var(--color-dark-surface)]/30 blur-[50px] rounded-full"></div>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
}
