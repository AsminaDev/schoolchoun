"use client";

import React, { useEffect, useState } from "react";
import { fetchNotices, createNotice, updateNotice, deleteNotice } from "@/lib/api";
import { FileText, Plus, Pencil, Trash2, AlertTriangle, Info, TrendingUp, Building } from "lucide-react";

const priorityColors: Record<string, string> = {
  high: "bg-rose-500/20 text-rose-400 border-rose-500/30",
  medium: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  low: "bg-gray-700/50 text-gray-400 border-gray-600/30",
};

const typeIcons: Record<string, any> = {
  emergency: AlertTriangle,
  public: Info,
  tender: TrendingUp,
  government: Building,
};

const defaultForm = { title: "", titleNe: "", type: "public", priority: "low", publishedAt: "", expiresAt: "", pdfUrl: "" };

export default function AdminNotices() {
  const [notices, setNotices] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(defaultForm);

  const load = () => {
    setLoading(true);
    fetchNotices({ limit: 20 }).then(d => { setNotices(d?.data ?? []); setTotal(d?.meta?.total ?? 0); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const resetForm = () => { setForm(defaultForm); setEditingId(null); };

  const handleSave = async () => {
    if (!form.titleNe.trim() && !form.title.trim()) return;
    setSaving(true);
    try {
      if (editingId) {
        await updateNotice(editingId, form);
        setNotices(prev => prev.map(n => n.id === editingId ? { ...n, ...form } : n));
      } else {
        const created = await createNotice(form);
        setNotices(prev => [created, ...prev]);
        setTotal(t => t + 1);
      }
      resetForm();
      setShowForm(false);
    } catch {
      const fakeId = editingId || `not_${Date.now()}`;
      const entry = { id: fakeId, ...form, createdAt: new Date().toISOString() };
      setNotices(prev => editingId ? prev.map(n => n.id === editingId ? entry : n) : [entry, ...prev]);
      if (!editingId) setTotal(t => t + 1);
      resetForm();
      setShowForm(false);
    }
    setSaving(false);
  };

  const handleEdit = (n: any) => {
    setForm({
      title: n.title || "", titleNe: n.titleNe || "", type: n.type || "public", priority: n.priority || "low",
      publishedAt: n.publishedAt ? new Date(n.publishedAt).toISOString().slice(0, 16) : "",
      expiresAt: n.expiresAt ? new Date(n.expiresAt).toISOString().slice(0, 16) : "",
      pdfUrl: n.pdfUrl || "",
    });
    setEditingId(n.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this notice?")) return;
    try { await deleteNotice(id); } catch {}
    setNotices(prev => prev.filter(n => n.id !== id));
    setTotal(t => t - 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><FileText className="h-6 w-6 text-amber-400" />Notices</h1>
          <p className="text-sm text-muted-foreground font-nepali mt-0.5">सूचनाहरू व्यवस्थापन — {total} total</p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(!showForm); }} className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-foreground text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-amber-500/20">
          <Plus className="h-4 w-4" /> New Notice
        </button>
      </div>

      {/* Create/Edit Form */}
      {showForm && (
        <div className="bg-card border border-amber-500/30 rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-foreground">{editingId ? "Edit Notice" : "Create New Notice"}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Title (Nepali)</label>
              <input value={form.titleNe} onChange={e => setForm(p => ({ ...p, titleNe: e.target.value }))} placeholder="सूचनाको शीर्षक..." className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-amber-500 font-nepali" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Title (English)</label>
              <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Notice title in English..." className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-amber-500" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Type</label>
              <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))} className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-amber-500">
                <option value="public">Public</option>
                <option value="tender">Tender</option>
                <option value="emergency">Emergency</option>
                <option value="government">Government</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Priority</label>
              <select value={form.priority} onChange={e => setForm(p => ({ ...p, priority: e.target.value }))} className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-amber-500">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Published At</label>
              <input type="datetime-local" value={form.publishedAt} onChange={e => setForm(p => ({ ...p, publishedAt: e.target.value }))} className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-amber-500" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Expires At</label>
              <input type="datetime-local" value={form.expiresAt} onChange={e => setForm(p => ({ ...p, expiresAt: e.target.value }))} className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-amber-500" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">PDF URL (Optional)</label>
              <input value={form.pdfUrl} onChange={e => setForm(p => ({ ...p, pdfUrl: e.target.value }))} placeholder="https://..." className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-amber-500" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={handleSave} disabled={saving} className="flex-1 bg-amber-500 hover:bg-amber-600 text-foreground text-sm font-semibold py-2.5 rounded-xl transition-all disabled:opacity-50">
              {saving ? "Saving..." : editingId ? "Update Notice" : "Publish Notice"}
            </button>
            <button onClick={() => { resetForm(); setShowForm(false); }} className="px-5 text-sm text-muted-foreground hover:text-foreground bg-muted rounded-xl transition-all">Cancel</button>
          </div>
        </div>
      )}

      {/* Notice List */}
      <div className="space-y-3">
        {loading ? Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-16 bg-card border border-border rounded-2xl animate-pulse" />
        )) : notices.length === 0 ? (
          <div className="bg-card border border-border rounded-2xl p-12 text-center">
            <FileText className="h-10 w-10 text-gray-700 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No notices yet</p>
            <p className="text-xs text-muted-foreground font-nepali mt-1">कुनै सूचना छैन</p>
          </div>
        ) : notices.map((n: any) => {
          const Icon = typeIcons[n.type] ?? Info;
          const expiresAt = new Date(n.expiresAt);
          const isExpired = expiresAt < new Date();
          return (
            <div key={n.id} className="bg-card border border-border rounded-2xl px-5 py-4 flex items-center gap-4 group hover:border-border transition-all">
              <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                <Icon className="h-5 w-5 text-amber-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate font-nepali text-sm">{n.titleNe || n.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">Expires: {expiresAt.toLocaleDateString()} {isExpired && <span className="text-rose-400 ml-1">(Expired)</span>}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${priorityColors[n.priority] ?? priorityColors.low}`}>
                  {n.priority?.toUpperCase()}
                </span>
                <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => handleEdit(n)} className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-blue-400 transition-colors"><Pencil className="h-3.5 w-3.5" /></button>
                  <button onClick={() => handleDelete(n.id)} className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-rose-400 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
