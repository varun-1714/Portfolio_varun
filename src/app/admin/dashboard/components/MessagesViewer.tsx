"use client";

import { useState, useEffect } from "react";
import { Mail, MailOpen, Trash2, Calendar, Phone, Briefcase, User, ExternalLink } from "lucide-react";

export default function MessagesViewer() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMsg, setSelectedMsg] = useState<any | null>(null);

  const fetchMessages = () => {
    fetch("/api/contact")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setMessages(data.data);
        }
        setLoading(false);
      });
  };

  useEffect(() => fetchMessages(), []);

  const handleSelect = async (msg: any) => {
    setSelectedMsg(msg);
    if (msg.status === "unread") {
      // Mark as read in background
      await fetch("/api/contact", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: msg._id, status: "read" })
      });
      // Update local state status
      setMessages(prev => prev.map(m => m._id === msg._id ? { ...m, status: "read" } : m));
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === "read" ? "unread" : "read";
    await fetch("/api/contact", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: nextStatus })
    });
    setMessages(prev => prev.map(m => m._id === id ? { ...m, status: nextStatus } : m));
    if (selectedMsg && selectedMsg._id === id) {
      setSelectedMsg((prev: any) => ({ ...prev, status: nextStatus }));
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message permanently?")) return;
    await fetch("/api/contact", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    setMessages(prev => prev.filter(m => m._id !== id));
    if (selectedMsg && selectedMsg._id === id) {
      setSelectedMsg(null);
    }
  };

  if (loading) return <div className="text-white text-center py-6">Loading messages...</div>;

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col lg:flex-row gap-6 min-h-[500px]">
      
      {/* Left Pane: Messages List */}
      <div className="w-full lg:w-2/5 flex flex-col gap-4 border-r border-white/5 pr-0 lg:pr-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
          <Mail className="text-[var(--color-accent)]" />
          Inbox Messages ({messages.filter(m => m.status === "unread").length} new)
        </h2>

        <div className="flex flex-col gap-3 overflow-y-auto max-h-[600px] pr-2">
          {messages.length === 0 ? (
            <p className="text-gray-500 text-center py-10">No messages in your inbox.</p>
          ) : (
            messages.map(msg => (
              <div 
                key={msg._id} 
                onClick={() => handleSelect(msg)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative group flex flex-col gap-1 ${
                  selectedMsg?._id === msg._id
                    ? "bg-[var(--color-dark-surface)]/40 border-[var(--color-accent)]/50"
                    : msg.status === "unread"
                      ? "bg-white/5 border-[var(--color-accent)]/20 shadow-[0_0_10px_rgba(196,248,255,0.05)]"
                      : "bg-black/30 border-white/5 hover:border-white/20"
                }`}
              >
                {msg.status === "unread" && (
                  <div className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_10px_var(--color-accent)]" />
                )}
                
                <span className="text-[10px] text-gray-500 flex items-center gap-1 font-sans">
                  <Calendar size={10} />
                  {new Date(msg.createdAt).toLocaleDateString()}
                </span>
                
                <h4 className={`text-white font-bold truncate ${msg.status === "unread" ? "text-glow-accent" : ""}`}>
                  {msg.name}
                </h4>
                
                <p className="text-gray-300 text-xs font-semibold truncate">
                  {msg.subject}
                </p>
                
                <p className="text-gray-500 text-xs truncate leading-relaxed">
                  {msg.message}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right Pane: Message Viewer */}
      <div className="flex-1 w-full bg-black/20 rounded-xl p-6 border border-white/5 flex flex-col justify-between">
        {selectedMsg ? (
          <div className="flex flex-col h-full justify-between gap-6">
            <div className="space-y-6">
              {/* Header Info */}
              <div className="flex flex-wrap justify-between items-start gap-4 pb-4 border-b border-white/5">
                <div>
                  <h3 className="text-xl font-bold text-white text-glow-accent flex items-center gap-2">
                    <User size={18} className="text-[var(--color-accent)]" />
                    {selectedMsg.name}
                  </h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-gray-400 font-sans">
                    <a href={`mailto:${selectedMsg.email}`} className="hover:text-[var(--color-accent)] transition-colors flex items-center gap-1">
                      <Mail size={14} /> {selectedMsg.email}
                    </a>
                    {selectedMsg.phone && (
                      <span className="flex items-center gap-1">
                        <Phone size={14} /> {selectedMsg.phone}
                      </span>
                    )}
                    {selectedMsg.company && (
                      <span className="flex items-center gap-1">
                        <Briefcase size={14} /> {selectedMsg.company}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => handleToggleStatus(selectedMsg._id, selectedMsg.status)}
                    className="p-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 hover:text-[var(--color-accent)] hover:bg-white/10 transition-all cursor-pointer"
                    title={selectedMsg.status === "read" ? "Mark as unread" : "Mark as read"}
                  >
                    {selectedMsg.status === "read" ? <MailOpen size={16} /> : <Mail size={16} />}
                  </button>
                  <button 
                    onClick={() => handleDelete(selectedMsg._id)}
                    className="p-2 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/20 transition-all cursor-pointer"
                    title="Delete message"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Subject */}
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-sans">Subject</span>
                <span className="text-white font-bold mt-1 block">{selectedMsg.subject}</span>
              </div>

              {/* Message Text */}
              <div className="space-y-2">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-sans">Message</span>
                <div className="text-gray-300 text-sm leading-relaxed bg-black/40 border border-white/5 p-5 rounded-xl whitespace-pre-wrap max-h-[300px] overflow-y-auto">
                  {selectedMsg.message}
                </div>
              </div>
            </div>

            {/* Quick Action Button */}
            <div className="pt-4 border-t border-white/5 mt-auto flex justify-end">
              <a 
                href={`mailto:${selectedMsg.email}?subject=Reply: ${encodeURIComponent(selectedMsg.subject)}`}
                className="flex items-center gap-2 px-6 py-2.5 bg-[var(--color-accent)] text-black font-bold rounded-xl hover:shadow-[0_0_15px_rgba(196,248,255,0.4)] hover:scale-[1.02] transition-all cursor-pointer"
              >
                Send Email Reply
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center py-20 text-gray-500">
            <MailOpen size={48} className="opacity-30 mb-4" />
            <p>Select a message from the list to view details.</p>
          </div>
        )}
      </div>

    </div>
  );
}
