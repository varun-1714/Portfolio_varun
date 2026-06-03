"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit, Save, X } from "lucide-react";

export default function SkillsEditor() {
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", percentage: 50, order: 0 });

  const fetchSkills = () => {
    fetch("/api/skills")
      .then(res => res.json())
      .then(data => {
        if (data.success) setSkills(data.data);
        setLoading(false);
      });
  };

  useEffect(() => fetchSkills(), []);

  const handleSave = async () => {
    const url = "/api/skills";
    const method = editingId ? "PUT" : "POST";
    const body = editingId ? { ...formData, id: editingId } : formData;

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    setEditingId(null);
    setFormData({ name: "", percentage: 50, order: 0 });
    fetchSkills();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    await fetch("/api/skills", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    fetchSkills();
  };

  const startEdit = (skill: any) => {
    setEditingId(skill._id);
    setFormData({ name: skill.name, percentage: skill.percentage, order: skill.order });
  };

  if (loading) return <div>Loading skills...</div>;

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10">
      <h2 className="text-2xl font-bold text-white mb-6">Skills Management</h2>
      
      <div className="bg-black/30 p-4 rounded-xl border border-white/5 mb-8">
        <h3 className="text-lg font-bold text-white mb-4">{editingId ? "Edit Skill" : "Add New Skill"}</h3>
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-sm text-gray-400">Skill Name</label>
            <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" placeholder="e.g. React" />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-sm text-gray-400">Percentage (0-100)</label>
            <input type="number" min="0" max="100" value={formData.percentage} onChange={e => setFormData({...formData, percentage: parseInt(e.target.value)})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-sm text-gray-400">Order</label>
            <input type="number" value={formData.order} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
          </div>
          <div className="flex gap-2">
            <button onClick={handleSave} className="flex items-center gap-2 px-6 py-2 h-[42px] bg-[var(--color-accent)] text-black font-bold rounded-xl hover:bg-cyan-400 transition-colors">
              <Save size={18} /> {editingId ? "Update" : "Add"}
            </button>
            {editingId && (
              <button onClick={() => { setEditingId(null); setFormData({name: "", percentage: 50, order: 0}) }} className="flex items-center justify-center w-[42px] h-[42px] bg-gray-600 text-white font-bold rounded-xl hover:bg-gray-500 transition-colors">
                <X size={18} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {skills.map(skill => (
          <div key={skill._id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
            <div className="flex-1">
              <h4 className="text-white font-bold text-lg">{skill.name}</h4>
              <div className="w-full max-w-md h-2 bg-black rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-[var(--color-dark-surface)]" style={{ width: `${skill.percentage}%` }}></div>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => startEdit(skill)} className="p-2 bg-[var(--color-accent)]/20 text-[var(--color-accent)] rounded-lg hover:bg-[var(--color-accent)]/30 transition-colors"><Edit size={18} /></button>
              <button onClick={() => handleDelete(skill._id)} className="p-2 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500/30 transition-colors"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
        {skills.length === 0 && <p className="text-gray-400">No skills added yet.</p>}
      </div>
    </div>
  );
}
