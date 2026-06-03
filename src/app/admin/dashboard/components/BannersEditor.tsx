"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit, Save, X, Image as ImageIcon, Video } from "lucide-react";

export default function BannersEditor() {
  const [banners, setBanners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: "",
    mediaUrl: "",
    targetUrl: "",
    thumbnailUrl: "",
    isVideo: false,
    order: 0,
  });

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const res = await fetch("/api/banners");
      const data = await res.json();
      setBanners(data);
    } catch (error) {
      console.error("Failed to fetch banners");
    } finally {
      setLoading(false);
    }
  };

  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [uploadingThumbnail, setUploadingThumbnail] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'mediaUrl' | 'thumbnailUrl') => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (field === 'mediaUrl') setUploadingMedia(true);
    else setUploadingThumbnail(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) {
        setFormData(prev => ({ ...prev, [field]: data.url }));
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (error) {
      alert("Upload failed");
    } finally {
      if (field === 'mediaUrl') setUploadingMedia(false);
      else setUploadingThumbnail(false);
    }
  };

  const handleEdit = (banner: any) => {
    setEditingId(banner._id);
    setFormData({
      title: banner.title,
      mediaUrl: banner.mediaUrl,
      targetUrl: banner.targetUrl || "",
      thumbnailUrl: banner.thumbnailUrl || "",
      isVideo: banner.isVideo,
      order: banner.order,
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ title: "", mediaUrl: "", targetUrl: "", thumbnailUrl: "", isVideo: false, order: 0 });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = "/api/banners";
      const method = editingId ? "PUT" : "POST";
      const body = editingId ? { _id: editingId, ...formData } : formData;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        fetchBanners();
        handleCancel();
      }
    } catch (error) {
      console.error("Failed to save banner");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this banner?")) return;
    try {
      const res = await fetch(`/api/banners?id=${id}`, { method: "DELETE" });
      if (res.ok) fetchBanners();
    } catch (error) {
      console.error("Failed to delete banner");
    }
  };

  if (loading) return <div className="text-white">Loading banners...</div>;

  return (
    <div className="space-y-8">
      {/* Form */}
      <div className="glass-card p-6 rounded-2xl border border-white/10">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          {editingId ? <Edit size={20} className="text-[var(--color-accent)]" /> : <Plus size={20} className="text-[var(--color-accent)]" />}
          {editingId ? "Edit Hero Banner" : "Add New Hero Banner"}
        </h3>
        
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm text-gray-400">Banner Title</label>
              <input 
                type="text" 
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)]" 
                placeholder="e.g. Promotional Video 1"
              />
            </div>

            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm text-gray-400">Target URL (On Click)</label>
              <input 
                type="url" 
                value={formData.targetUrl}
                onChange={(e) => setFormData({...formData, targetUrl: e.target.value})}
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)]" 
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm text-gray-400 flex justify-between">
                <span>Media URL (Video or Image)</span>
                {uploadingMedia && <span className="text-[var(--color-accent)] text-xs animate-pulse">Uploading...</span>}
              </label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  required
                  value={formData.mediaUrl}
                  onChange={(e) => setFormData({...formData, mediaUrl: e.target.value})}
                  className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)]" 
                  placeholder="https:// or /uploads/..."
                />
                <label className="cursor-pointer bg-white/10 hover:bg-white/20 transition-colors border border-white/10 rounded-xl px-4 py-3 text-white flex items-center justify-center">
                  <ImageIcon size={20} />
                  <input type="file" accept="image/*,video/*" className="hidden" onChange={(e) => handleFileUpload(e, 'mediaUrl')} disabled={uploadingMedia} />
                </label>
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-2">
              <label className="text-sm text-gray-400 flex justify-between">
                <span>Thumbnail URL (Poster)</span>
                {uploadingThumbnail && <span className="text-[var(--color-accent)] text-xs animate-pulse">Uploading...</span>}
              </label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={formData.thumbnailUrl}
                  onChange={(e) => setFormData({...formData, thumbnailUrl: e.target.value})}
                  className="flex-1 bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--color-accent)]" 
                  placeholder="https:// or /uploads/..."
                />
                <label className="cursor-pointer bg-white/10 hover:bg-white/20 transition-colors border border-white/10 rounded-xl px-4 py-3 text-white flex items-center justify-center">
                  <ImageIcon size={20} />
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, 'thumbnailUrl')} disabled={uploadingThumbnail} />
                </label>
              </div>
            </div>
          </div>

          <div className="flex gap-6 mt-2">
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="isVideo"
                checked={formData.isVideo}
                onChange={(e) => setFormData({...formData, isVideo: e.target.checked})}
                className="w-5 h-5 accent-[var(--color-accent)]" 
              />
              <label htmlFor="isVideo" className="text-gray-300">Is this a Video URL? (.mp4)</label>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-gray-400 text-sm">Order</label>
              <input 
                type="number" 
                value={formData.order}
                onChange={(e) => setFormData({...formData, order: parseInt(e.target.value) || 0})}
                className="w-20 bg-black/50 border border-white/10 rounded-lg px-3 py-1 text-white focus:outline-none focus:border-[var(--color-accent)]" 
              />
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button type="submit" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-accent)] text-[#050505] font-bold hover:shadow-[0_0_15px_rgba(172,200,162,0.4)] transition-all">
              <Save size={18} /> {editingId ? "Update Banner" : "Save Banner"}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancel} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-all">
                <X size={18} /> Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {banners.map((banner) => (
          <div key={banner._id} className="glass-card rounded-2xl border border-white/10 overflow-hidden flex flex-col">
            <div className="h-40 w-full relative bg-black flex items-center justify-center">
              {banner.isVideo ? (
                <div className="absolute inset-0 flex items-center justify-center bg-[#111]">
                   {banner.thumbnailUrl ? (
                     <img src={banner.thumbnailUrl} alt="Thumbnail" className="w-full h-full object-cover opacity-50" />
                   ) : (
                     <Video className="text-gray-500" size={48} />
                   )}
                   <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs text-white">Video</div>
                </div>
              ) : (
                <img src={banner.mediaUrl} alt={banner.title} className="w-full h-full object-cover" />
              )}
            </div>
            
            <div className="p-4 flex flex-col flex-1">
              <h4 className="text-lg font-bold text-white mb-2">{banner.title}</h4>
              <p className="text-gray-400 text-sm mb-4 truncate">Order: {banner.order}</p>
              
              <div className="flex justify-end gap-2 mt-auto pt-4 border-t border-white/10">
                <button onClick={() => handleEdit(banner)} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-[var(--color-accent)] transition-colors">
                  <Edit size={16} />
                </button>
                <button onClick={() => handleDelete(banner._id)} className="p-2 bg-white/5 hover:bg-red-500/20 rounded-lg text-red-400 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {banners.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            No banners added yet. Add your first promotional video or image!
          </div>
        )}
      </div>
    </div>
  );
}
