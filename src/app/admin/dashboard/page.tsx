"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, User, Database, Briefcase, Mail, Key, GraduationCap } from "lucide-react";

import ProfileEditor from "./components/ProfileEditor";
import SkillsEditor from "./components/SkillsEditor";
import ProjectsEditor from "./components/ProjectsEditor";
import BannersEditor from "./components/BannersEditor";
import TimelineEditor from "./components/TimelineEditor";
import CredentialsEditor from "./components/CredentialsEditor";
import MessagesViewer from "./components/MessagesViewer";

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login");
    }
  }, [status, router]);

  if (status === "loading" || !session) {
    return <div className="min-h-screen flex items-center justify-center text-white">Loading Dashboard...</div>;
  }

  const tabs = [
    { id: "profile", label: "Profile & Socials", icon: <User size={18} /> },
    { id: "banners", label: "Hero Banners", icon: <Database size={18} /> },
    { id: "skills", label: "Skills", icon: <Database size={18} /> },
    { id: "education", label: "Education & Certifications", icon: <GraduationCap size={18} /> },
    { id: "experience_timeline", label: "Experience & Milestones", icon: <Briefcase size={18} /> },
    { id: "projects", label: "Projects", icon: <Briefcase size={18} /> },
    { id: "credentials", label: "Admin Credentials", icon: <Key size={18} /> },
    { id: "messages", label: "Messages", icon: <Mail size={18} /> },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-20">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Content Management System</h1>
          <p className="text-gray-400">Welcome, {(session.user as any)?.name}. Update your portfolio dynamically.</p>
        </div>
        <button 
          onClick={() => signOut({ callbackUrl: '/' })}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors font-medium font-sans"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Navigation */}
        <div className="w-full lg:w-64 flex-shrink-0 font-sans">
          <div className="glass-card rounded-2xl p-4 sticky top-24 border border-white/10">
            <nav className="flex flex-col gap-2">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left ${
                    activeTab === tab.id 
                      ? "bg-white/10 text-white font-bold border border-white/10" 
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className={activeTab === tab.id ? "text-[var(--color-accent)]" : ""}>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 w-full font-sans">
          {activeTab === "profile" && <ProfileEditor />}
          {activeTab === "banners" && <BannersEditor />}
          {activeTab === "skills" && <SkillsEditor />}
          {activeTab === "education" && <TimelineEditor filterGroup="academic" />}
          {activeTab === "experience_timeline" && <TimelineEditor filterGroup="professional" />}
          {activeTab === "projects" && <ProjectsEditor />}
          {activeTab === "credentials" && <CredentialsEditor />}
          {activeTab === "messages" && <MessagesViewer />}
        </div>

      </div>
    </div>
  );
}
