"use client";

import { useState, useEffect } from "react";
import { Key, User, Mail, Save } from "lucide-react";

export default function CredentialsEditor() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ text: "", type: "" });

  useEffect(() => {
    fetch("/api/auth/update-credentials")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setFormData(prev => ({
            ...prev,
            name: data.data.name || "",
            email: data.data.email || ""
          }));
        }
        setLoading(false);
      });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.currentPassword) {
      setStatusMsg({ text: "Current password is required to verify identity.", type: "error" });
      return;
    }

    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      setStatusMsg({ text: "New passwords do not match.", type: "error" });
      return;
    }

    setSaving(true);
    setStatusMsg({ text: "", type: "" });

    try {
      const res = await fetch("/api/auth/update-credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: formData.currentPassword,
          name: formData.name,
          email: formData.email,
          newPassword: formData.newPassword || undefined
        })
      });

      const data = await res.json();
      if (res.ok) {
        setStatusMsg({ text: "Credentials updated successfully!", type: "success" });
        setFormData(prev => ({
          ...prev,
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
        }));
      } else {
        setStatusMsg({ text: data.error || "Failed to update credentials.", type: "error" });
      }
    } catch (err) {
      setStatusMsg({ text: "A connection error occurred.", type: "error" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-white text-center py-6">Loading credentials settings...</div>;

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <Key className="text-[var(--color-accent)]" />
        Credentials Settings
      </h2>

      {statusMsg.text && (
        <div className={`p-4 mb-6 rounded-xl border ${
          statusMsg.type === "error" 
            ? "bg-red-500/10 text-red-400 border-red-500/20" 
            : "bg-green-500/10 text-green-400 border-green-500/20"
        }`}>
          {statusMsg.text}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400 flex items-center gap-2">
              <User size={16} /> Display Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400 flex items-center gap-2">
              <Mail size={16} /> Email / Username
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none"
              required
            />
          </div>
        </div>

        <div className="h-px bg-white/5 my-6" />

        <h3 className="text-lg font-bold text-white mb-4">Change Password (Optional)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              placeholder="Leave blank to keep current password"
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none"
              minLength={6}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">Confirm New Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your new password"
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none"
              minLength={6}
            />
          </div>
        </div>

        <div className="h-px bg-white/5 my-6" />

        <div className="flex flex-col gap-2 max-w-md">
          <label className="text-sm font-semibold text-yellow-400 flex items-center gap-2">
            ⚠️ Verification Required
          </label>
          <input
            type="password"
            name="currentPassword"
            value={formData.currentPassword}
            onChange={handleChange}
            placeholder="Enter current password to save changes"
            className="w-full bg-black/50 border border-yellow-500/20 rounded-xl px-4 py-2 text-white focus:border-yellow-500 outline-none"
            required
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 px-6 py-3 bg-[var(--color-accent)] text-black font-bold rounded-xl hover:shadow-[0_0_15px_rgba(196,248,255,0.4)] hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save size={18} />
          {saving ? "Saving Changes..." : "Save Credentials"}
        </button>
      </form>
    </div>
  );
}
