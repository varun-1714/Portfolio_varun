"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, Phone } from "lucide-react";

export default function ContactForm({ profile }: { profile: any }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", company: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Failed to submit contact form:", error);
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <section className="py-20 w-full relative" id="contact">
      <div className="flex flex-col lg:flex-row gap-16 relative z-10">
        
        {/* Contact Info */}
        <div className="flex-1">
          <h2 className="text-4xl font-bold text-white mb-4">Let's Build Something Great 🚀</h2>
          <p className="text-gray-400 mb-10 text-lg">
            Have a project in mind or want to discuss opportunities? Feel free to reach out. I'm currently open to new opportunities.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 glass rounded-xl border border-white/5">
              <div className="p-3 bg-[var(--color-accent)]/10 text-[var(--color-accent)] rounded-lg">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email Me At</p>
                <p className="text-white font-medium">{profile?.email || "contact@developer.com"}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 glass rounded-xl border border-white/5">
              <div className="p-3 bg-[var(--color-dark-surface)]/10 text-[var(--color-accent)] rounded-lg">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Call Me At</p>
                <p className="text-white font-medium">{profile?.phone || "+1 (234) 567-890"}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 glass rounded-xl border border-white/5">
              <div className="p-3 bg-[var(--color-accent)]/10 text-[var(--color-accent)] rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="text-white font-medium">{profile?.location || "San Francisco, CA"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="flex-[1.5] w-full">
          <form onSubmit={handleSubmit} className="glass-card p-8 rounded-3xl border border-white/10 flex flex-col gap-6">
            
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-1 flex flex-col gap-2">
                <label htmlFor="name" className="text-sm text-gray-400 pl-1">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all" 
                  placeholder="John Doe"
                />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label htmlFor="email" className="text-sm text-gray-400 pl-1">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all" 
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-1 flex flex-col gap-2">
                <label htmlFor="phone" className="text-sm text-gray-400 pl-1">Phone Number (Optional)</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all" 
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label htmlFor="company" className="text-sm text-gray-400 pl-1">Company (Optional)</label>
                <input 
                  type="text" 
                  id="company" 
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all" 
                  placeholder="Tech Corp"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="text-sm text-gray-400 pl-1">Subject</label>
              <input 
                type="text" 
                id="subject" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all" 
                placeholder="How can I help you?"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm text-gray-400 pl-1">Message</label>
              <textarea 
                id="message" 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)] focus:ring-1 focus:ring-[var(--color-accent)] transition-all resize-none" 
                placeholder="Tell me about your project..."
              />
            </div>

            <button 
              type="submit" 
              disabled={status === "submitting" || status === "success"}
              className="w-full mt-2 py-4 rounded-xl bg-[var(--color-accent)] text-[#050505] font-bold text-lg hover:shadow-[0_0_20px_rgba(172,200,162,0.4)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? (
                <span className="animate-pulse">Sending...</span>
              ) : status === "success" ? (
                <span>Message Sent! ✓</span>
              ) : (
                <>
                  Send Message
                  <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
