"use client";

import { useState, useEffect } from "react";
import { Save } from "lucide-react";

export default function ProfileEditor() {
  const [profile, setProfile] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    fetch("/api/profile")
      .then(res => res.json())
      .then(data => {
        if (data.success) setProfile(data.data);
        setLoading(false);
      });
  }, []);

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
        setProfile((prev: any) => ({ ...prev, profileImageUrl: data.url }));
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (error) {
      alert("Upload failed");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleChange = (e: any) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile)
    });
    setSaving(false);
    alert("Profile saved successfully!");
  };

  if (loading) return <div>Loading profile...</div>;

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10">
      <h2 className="text-2xl font-bold text-white mb-6">Profile & Socials Settings</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">Name</label>
          <input name="name" value={profile.name || ""} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400 flex justify-between">
            <span>Profile Image URL</span>
            {uploadingImage && <span className="text-[var(--color-accent)] text-xs animate-pulse">Uploading...</span>}
          </label>
          <div className="flex gap-2">
            <input name="profileImageUrl" value={profile.profileImageUrl || ""} onChange={handleChange} placeholder="https://imgur.com/..." className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
            <label className="cursor-pointer bg-white/10 hover:bg-white/20 transition-colors border border-white/10 rounded-xl px-4 py-2 text-white flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
              <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} disabled={uploadingImage} />
            </label>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">Email Address</label>
          <input name="email" value={profile.email || ""} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">Phone Number</label>
          <input name="phone" value={profile.phone || ""} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">Location</label>
          <input name="location" value={profile.location || ""} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">Hero Text (Tagline)</label>
          <input name="heroText" value={profile.heroText || ""} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
        </div>
      </div>

      <h3 className="text-lg font-bold text-white mb-4">Social Links</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">LinkedIn URL</label>
          <input name="linkedin" value={profile.linkedin || ""} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">GitHub URL</label>
          <input name="github" value={profile.github || ""} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">LeetCode URL</label>
          <input name="leetcode" value={profile.leetcode || ""} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">Instagram URL</label>
          <input name="instagram" value={profile.instagram || ""} onChange={handleChange} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none" />
        </div>
      </div>

      <div className="flex flex-col gap-2 mb-6">
        <label className="text-sm text-gray-400">About Me Description</label>
        <textarea name="aboutText" value={profile.aboutText || ""} onChange={handleChange} rows={4} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[var(--color-accent)] outline-none resize-none" />
      </div>

      <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-6 py-3 bg-[var(--color-accent)] text-black font-bold rounded-xl hover:shadow-[0_0_15px_rgba(172,200,162,0.4)] transition-all">
        <Save size={18} />
        {saving ? "Saving..." : "Save Profile"}
      </button>
    </div>
  );
}
