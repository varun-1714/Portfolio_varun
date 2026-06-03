"use client";

import { useState, useEffect } from "react";
import { Edit2, Trash2, Plus, GripVertical, AlertCircle, CheckCircle } from "lucide-react";

interface TimelineItem {
  _id?: string;
  title: string;
  organization: string;
  dateRange: string;
  description?: string;
  type: 'education' | 'experience' | 'certification' | 'training' | 'award';
  order: number;
}

export default function TimelineEditor({ 
  filterGroup = "academic" 
}: { 
  filterGroup?: "academic" | "professional"; 
}) {
  const [items, setItems] = useState<TimelineItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ text: "", type: "" });

  const defaultType = filterGroup === "academic" ? "education" : "experience";

  const initialForm = {
    title: "", 
    organization: "", 
    dateRange: "", 
    description: "", 
    type: defaultType as any, 
    order: 0
  };
  const [formData, setFormData] = useState(initialForm);

  // Sync default type if filterGroup changes
  useEffect(() => {
    setFormData(prev => ({ ...prev, type: defaultType }));
  }, [filterGroup, defaultType]);

  const fetchItems = () => {
    fetch("/api/timeline")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          // Filter items based on the active tab group
          const allItems: TimelineItem[] = data.data || [];
          const filtered = allItems.filter(item => {
            if (filterGroup === "academic") {
              return item.type === "education" || item.type === "certification" || item.type === "training";
            } else {
              return item.type === "experience" || item.type === "award" || (item.type as string) === "internship";
            }
          });
          setItems(filtered);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchItems();
  }, [filterGroup]);

  const handleSave = async () => {
    if (!formData.title || !formData.organization || !formData.dateRange) {
      setStatusMsg({ text: "Please fill out all required fields (Title, Organization, and Date Range).", type: "error" });
      return;
    }

    setSaving(true);
    setStatusMsg({ text: "", type: "" });

    const url = "/api/timeline";
    const method = editingId ? "PUT" : "POST";
    
    const body = editingId 
      ? { id: editingId, ...formData }
      : { ...formData };

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      const data = await res.json();
      if (res.ok) {
        setStatusMsg({ 
          text: editingId ? "Timeline item updated successfully!" : "Timeline item added successfully!", 
          type: "success" 
        });
        setEditingId(null);
        setFormData(initialForm);
        fetchItems();
      } else {
        setStatusMsg({ text: data.error || "Failed to save timeline item.", type: "error" });
      }
    } catch (err) {
      setStatusMsg({ text: "A connection error occurred.", type: "error" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    
    setStatusMsg({ text: "", type: "" });
    try {
      const res = await fetch("/api/timeline", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      
      if (res.ok) {
        setStatusMsg({ text: "Item deleted successfully.", type: "success" });
        fetchItems();
      } else {
        const data = await res.json();
        setStatusMsg({ text: data.error || "Failed to delete item.", type: "error" });
      }
    } catch (err) {
      setStatusMsg({ text: "Failed to delete item due to a server error.", type: "error" });
    }
  };

  const startEdit = (item: TimelineItem) => {
    setEditingId(item._id || null);
    setFormData({
      title: item.title || "",
      organization: item.organization || "",
      dateRange: item.dateRange || "",
      description: item.description || "",
      type: item.type || defaultType,
      order: item.order ?? 0
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return <div className="text-white text-center py-6">Loading items...</div>;

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10">
      <h2 className="text-2xl font-bold text-white mb-6">
        {filterGroup === "academic" 
          ? "Manage Education & Certifications" 
          : "Manage Experience & Milestones"}
      </h2>
      
      {statusMsg.text && (
        <div className={`p-4 mb-6 rounded-xl border flex items-center gap-3 ${
          statusMsg.type === "error" 
            ? "bg-red-500/10 text-red-400 border-red-500/20" 
            : "bg-green-500/10 text-green-400 border-green-500/20"
        }`}>
          {statusMsg.type === "error" ? <AlertCircle size={20} /> : <CheckCircle size={20} />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      <div className="bg-black/30 p-6 rounded-xl border border-white/5 mb-8">
        <h3 className="text-lg font-bold text-white mb-4">
          {editingId ? "Edit Timeline Entry" : "Add New Timeline Entry"}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Title / Degree / Role *</label>
            <input 
              type="text" 
              value={formData.title} 
              onChange={e => setFormData({...formData, title: e.target.value})} 
              placeholder={filterGroup === "academic" ? "B.Tech CSE" : "Senior Software Engineer"} 
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" 
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Organization / School / Institution *</label>
            <input 
              type="text" 
              value={formData.organization} 
              onChange={e => setFormData({...formData, organization: e.target.value})} 
              placeholder={filterGroup === "academic" ? "State University" : "Tech Corp Inc."} 
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" 
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Date Range *</label>
            <input 
              type="text" 
              value={formData.dateRange} 
              onChange={e => setFormData({...formData, dateRange: e.target.value})} 
              placeholder="e.g. 2022 - 2026 or Jan 2024 - Present" 
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" 
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Entry Type *</label>
            <select 
              value={formData.type} 
              onChange={e => setFormData({...formData, type: e.target.value as any})} 
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none appearance-none cursor-pointer"
            >
              {filterGroup === "academic" ? (
                <>
                  <option value="education">Education (School / College)</option>
                  <option value="certification">Certification</option>
                  <option value="training">Training Program</option>
                </>
              ) : (
                <>
                  <option value="experience">Work Experience / Internship</option>
                  <option value="award">Milestone / Award</option>
                </>
              )}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Sort Order (Lower numbers show first)</label>
            <input 
              type="number" 
              value={formData.order} 
              onChange={e => setFormData({...formData, order: parseInt(e.target.value) || 0})} 
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" 
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 mb-6">
          <label className="text-sm text-gray-400">Description / Details</label>
          <textarea 
            value={formData.description} 
            onChange={e => setFormData({...formData, description: e.target.value})} 
            rows={3} 
            placeholder="Describe your role, coursework, or achievements..." 
            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none resize-none" 
          />
        </div>

        <div className="flex gap-4">
          <button 
            onClick={handleSave} 
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2 bg-[var(--color-accent)] text-black font-bold rounded-xl hover:shadow-[0_0_15px_rgba(196,248,255,0.4)] transition-all cursor-pointer disabled:opacity-50"
          >
            <Plus size={18} />
            {saving ? "Saving..." : editingId ? "Update Entry" : "Add Entry"}
          </button>
          {editingId && (
            <button 
              onClick={() => { setEditingId(null); setFormData(initialForm); }} 
              className="px-6 py-2 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-all cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-bold text-white mb-2">Current Entries</h3>
        {items.length === 0 ? (
          <p className="text-gray-400">No entries in this category yet.</p>
        ) : (
          items.map(item => (
            <div key={item._id} className="flex items-center justify-between p-4 bg-black/40 border border-white/10 rounded-xl group hover:border-[var(--color-accent)]/50 transition-colors">
              <div className="flex items-center gap-4">
                <GripVertical className="text-gray-600 cursor-grab" size={20} />
                <div>
                  <h4 className="text-white font-bold flex items-center gap-2">
                    {item.title} 
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-gray-300">
                      {item.type === "award" ? "milestone / award" : item.type}
                    </span>
                  </h4>
                  <p className="text-gray-400 text-sm">{item.organization} • {item.dateRange}</p>
                </div>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => startEdit(item)} 
                  className="p-2 text-gray-400 hover:text-[var(--color-accent)] hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(item._id || "")} 
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
