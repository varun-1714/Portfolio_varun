import Link from "next/link";
import { Mail, Globe } from "lucide-react";

export default function Footer({ profile }: { profile: any }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-white/5 glass py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
              Portfolio<span className="text-[var(--color-accent)]">.</span>
            </Link>
            <p className="text-gray-400 mt-2 text-sm max-w-xs">
              Building premium, futuristic web experiences. Let's create something amazing together.
            </p>
          </div>

          <div className="flex space-x-6">
            <a href={profile?.github || "https://github.com"} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:text-glow-accent transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
            <a href={profile?.linkedin || "https://linkedin.com"} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:text-glow-accent transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href={profile?.leetcode || "https://leetcode.com"} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:text-glow-accent transition-all flex items-center" aria-label="LeetCode Profile">
              <svg role="img" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <title>LeetCode</title>
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.004-1.954a1.378 1.378 0 0 0-1.956-.004l-2.388 2.393c-1.127 1.116-2.923 1.144-4.075.064l-.042-.039-4.277-4.193a3.149 3.149 0 0 1-.676-.966 3.003 3.003 0 0 1-.186-.549 2.91 2.91 0 0 1-.034-1.229 2.95 2.95 0 0 1 .472-1.258l3.854-4.126 5.406-5.788a1.374 1.374 0 0 0-.961-2.355zM20.25 15.688a1.374 1.374 0 0 0-1.942 0l-3.344 3.351a1.374 1.374 0 0 0 1.942 1.942l3.344-3.351a1.374 1.374 0 0 0 0-1.942z"/>
              </svg>
            </a>
            <a href={`mailto:${profile?.email || "contact@example.com"}`} className="text-gray-400 hover:text-white hover:text-glow-accent transition-all">
              <Mail size={20} />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {currentYear} Developer Portfolio. All rights reserved. <span className="text-gray-400 ml-1">@varunkumarpulapaka</span></p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
