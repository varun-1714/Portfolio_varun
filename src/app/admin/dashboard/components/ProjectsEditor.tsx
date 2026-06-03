"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit, Save, X, ExternalLink } from "lucide-react";

export default function ProjectsEditor() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const initialForm = {
    title: "", desc: "", tags: "", github: "", live: "", imageUrl: "", projectType: "", featured: true
  };
  const [formData, setFormData] = useState(initialForm);
  const [uploadingImage, setUploadingImage] = useState(false);

  const fetchProjects = () => {
    fetch("/api/projects")
      .then(res => res.json())
      .then(data => {
        if (data.success) setProjects(data.data);
        setLoading(false);
      });
  };

  useEffect(() => fetchProjects(), []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const form = new FormData();
    form.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const data = await res.json();
      if (res.ok) {
        setFormData(prev => ({ ...prev, imageUrl: data.url }));
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (error) {
      alert("Upload failed");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async () => {
    const url = "/api/projects";
    const method = editingId ? "PUT" : "POST";
    
    // Parse tags string into array
    const tagsArray = formData.tags.split(",").map(t => t.trim()).filter(t => t !== "");
    
    const body = editingId 
      ? { id: editingId, title: formData.title, description: formData.desc, categoryTags: tagsArray, githubLink: formData.github, liveLink: formData.live, imageUrl: formData.imageUrl, projectType: formData.projectType, featured: formData.featured }
      : { title: formData.title, description: formData.desc, categoryTags: tagsArray, githubLink: formData.github, liveLink: formData.live, imageUrl: formData.imageUrl, projectType: formData.projectType, featured: formData.featured };

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    setEditingId(null);
    setFormData(initialForm);
    fetchProjects();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete project?")) return;
    await fetch("/api/projects", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    fetchProjects();
  };

  const startEdit = (proj: any) => {
    setEditingId(proj._id);
    setFormData({
      title: proj.title,
      desc: proj.description,
      tags: proj.categoryTags?.join(", ") || "",
      github: proj.githubLink || "",
      live: proj.liveLink || "",
      imageUrl: proj.imageUrl || "",
      projectType: proj.projectType || "",
      featured: proj.featured || false
    });
  };

  if (loading) return <div>Loading projects...</div>;

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10">
      <h2 className="text-2xl font-bold text-white mb-6">Projects Management</h2>
      
      <div className="bg-black/30 p-6 rounded-xl border border-white/5 mb-8 space-y-4">
        <h3 className="text-lg font-bold text-white">{editingId ? "Edit Project" : "Add New Project"}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Project Title</label>
            <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Project Type (e.g. Web App, AI & ML)</label>
            <input type="text" value={formData.projectType} onChange={e => setFormData({...formData, projectType: e.target.value})} placeholder="Web App" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">Tags (comma separated)</label>
          <input type="text" value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} placeholder="React, Node.js, MongoDB" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">Description</label>
          <textarea value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} rows={3} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none resize-none" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">GitHub Link</label>
            <input type="text" value={formData.github} onChange={e => setFormData({...formData, github: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Live Target URL</label>
            <input type="text" value={formData.live} onChange={e => setFormData({...formData, live: e.target.value})} placeholder="https://..." className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400 flex justify-between">
            <span>Project Poster Image URL</span>
            {uploadingImage && <span className="text-[var(--color-accent)] text-xs animate-pulse">Uploading...</span>}
          </label>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={formData.imageUrl} 
              onChange={e => setFormData({...formData, imageUrl: e.target.value})} 
              placeholder="https:// or /uploads/..." 
              className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" 
            />
            <label className="cursor-pointer bg-white/10 hover:bg-white/20 transition-colors border border-white/10 rounded-xl px-4 py-2 text-white flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
              <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} disabled={uploadingImage} />
            </label>
          </div>
        </div>

        <div className="flex items-center gap-4 justify-between mt-4 pt-4 border-t border-white/10">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={formData.featured} onChange={e => setFormData({...formData, featured: e.target.checked})} className="w-5 h-5 accent-[var(--color-accent)] rounded" />
            <span className="text-white">Featured Project (Shows on Home)</span>
          </label>
          
          <div className="flex gap-2">
            <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2 bg-[var(--color-dark-surface)] text-white font-bold rounded-xl hover:bg-fuchsia-500 transition-colors">
              <Save size={18} /> {editingId ? "Update Project" : "Add Project"}
            </button>
            {editingId && (
              <button onClick={() => { setEditingId(null); setFormData(initialForm) }} className="flex items-center justify-center px-4 py-2 bg-gray-600 text-white font-bold rounded-xl hover:bg-gray-500 transition-colors">
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {projects.map(proj => (
          <div key={proj._id} className="p-5 bg-white/5 rounded-xl border border-white/5 relative group">
            {proj.featured && <div className="absolute top-0 right-0 bg-[var(--color-accent)] text-black text-xs font-bold px-2 py-1 rounded-bl-xl rounded-tr-xl">Featured</div>}
            <h4 className="text-white font-bold text-lg mb-1 pr-16">{proj.title}</h4>
            <p className="text-gray-400 text-sm mb-3 line-clamp-2">{proj.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {proj.categoryTags?.map((tag: string, i: number) => (
                <span key={i} className="text-xs px-2 py-1 bg-black/40 text-gray-300 rounded border border-white/10">{tag}</span>
              ))}
            </div>
            <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/10">
              <div className="flex gap-3">
                <a href={proj.githubLink || "#"} className="text-gray-400 hover:text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                </a>
                <a href={proj.liveLink || "#"} className="text-gray-400 hover:text-[var(--color-accent)]"><ExternalLink size={18} /></a>
              </div>
              <div className="flex gap-2">
                <button onClick={() => startEdit(proj)} className="p-2 bg-[var(--color-accent)]/20 text-[var(--color-accent)] rounded-lg hover:bg-[var(--color-accent)]/30 transition-colors"><Edit size={16} /></button>
                <button onClick={() => handleDelete(proj._id)} className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
