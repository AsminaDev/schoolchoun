"use client";

import React, { useEffect, useState } from "react";
import { fetchAds, createAd, updateAd, deleteAd } from "@/lib/api";
import { Megaphone, Plus, Pencil, Trash2, ExternalLink, BarChart2, MousePointer } from "lucide-react";

const PLACEMENTS = ["HEADER", "SIDEBAR", "MID_PAGE", "FOOTER"];
const defaultForm = { title: "", imageUrl: "", targetUrl: "", placement: "HEADER", startDate: "", endDate: "" };

export default function AdminAds() {
  const [ads, setAds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [filterPlacement, setFilterPlacement] = useState("");
  const [form, setForm] = useState(defaultForm);

  const load = () => {
    setLoading(true);
    fetchAds(filterPlacement ? { placement: filterPlacement } : {})
      .then(d => { setAds(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  };
  useEffect(() => { load(); }, [filterPlacement]);

  const resetForm = () => { setForm(defaultForm); setEditingId(null); };

  const handleSave = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      if (editingId) {
        await updateAd(editingId, form);
        setAds(prev => prev.map(a => a.id === editingId ? { ...a, ...form } : a));
      } else {
        const created = await createAd(form);
        setAds(prev => [...prev, created]);
      }
      resetForm();
      setShowForm(false);
    } catch {
      const fakeId = editingId || `ad_${Date.now()}`;
      const entry = { id: fakeId, ...form, views: 0, clicks: 0, isActive: true };
      setAds(prev => editingId ? prev.map(a => a.id === editingId ? entry : a) : [...prev, entry]);
      resetForm();
      setShowForm(false);
    }
    setSaving(false);
  };

  const handleEdit = (ad: any) => {
    setForm({
      title: ad.title || "", imageUrl: ad.imageUrl || "", targetUrl: ad.targetUrl || "",
      placement: ad.placement || "HEADER",
      startDate: ad.startDate ? new Date(ad.startDate).toISOString().slice(0, 16) : "",
      endDate: ad.endDate ? new Date(ad.endDate).toISOString().slice(0, 16) : "",
    });
    setEditingId(ad.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this advertisement?")) return;
    try { await deleteAd(id); } catch {}
    setAds(prev => prev.filter(a => a.id !== id));
  };

  const now = new Date();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Megaphone className="h-6 w-6 text-emerald-400" />Advertisements</h1>
          <p className="text-sm text-muted-foreground font-nepali mt-0.5">विज्ञापन व्यवस्थापन — {ads.length} total</p>
        </div>
        <button onClick={() => { resetForm(); setShowForm(!showForm); }} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-foreground text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-emerald-500/20">
          <Plus className="h-4 w-4" /> New Ad
        </button>
      </div>

      {/* Create/Edit Form */}
      {showForm && (
        <div className="bg-card border border-emerald-500/30 rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-foreground">{editingId ? "Edit Advertisement" : "Create New Advertisement"}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Ad Title</label>
              <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Advertisement title..." className="w-full px-3 py-2 text-sm bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-emerald-500" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Image URL</label>
              <input value={form.imageUrl} onChange={e => setForm(p => ({ ...p, imageUrl: e.target.value }))} placeholder="https://..." className="w-full px-3 py-2 text-sm bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Target URL</label>
              <input value={form.targetUrl} onChange={e => setForm(p => ({ ...p, targetUrl: e.target.value }))} placeholder="https://advertiser.com" className="w-full px-3 py-2 text-sm bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Placement</label>
              <select value={form.placement} onChange={e => setForm(p => ({ ...p, placement: e.target.value }))} className="w-full px-3 py-2 text-sm bg-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-emerald-500">
                {PLACEMENTS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Start Date</label>
              <input type="datetime-local" value={form.startDate} onChange={e => setForm(p => ({ ...p, startDate: e.target.value }))} className="w-full px-3 py-2 text-sm bg-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">End Date</label>
              <input type="datetime-local" value={form.endDate} onChange={e => setForm(p => ({ ...p, endDate: e.target.value }))} className="w-full px-3 py-2 text-sm bg-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-emerald-500" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={handleSave} disabled={saving} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-foreground text-sm font-semibold py-2.5 rounded-xl transition-all disabled:opacity-50">
              {saving ? "Saving..." : editingId ? "Update Ad" : "Create Ad"}
            </button>
            <button onClick={() => { resetForm(); setShowForm(false); }} className="px-5 text-sm text-muted-foreground hover:text-foreground bg-muted rounded-xl transition-all">Cancel</button>
          </div>
        </div>
      )}

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        <button onClick={() => setFilterPlacement("")} className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${!filterPlacement ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-muted text-muted-foreground border border-border hover:text-foreground'}`}>All</button>
        {PLACEMENTS.map(p => (
          <button key={p} onClick={() => setFilterPlacement(p)} className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${filterPlacement === p ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-muted text-muted-foreground border border-border hover:text-foreground'}`}>{p}</button>
        ))}
      </div>

      {/* Ads Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {loading ? Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-48 bg-card border border-border rounded-2xl animate-pulse" />
        )) : ads.length === 0 ? (
          <div className="col-span-full bg-card border border-border rounded-2xl p-12 text-center">
            <Megaphone className="h-10 w-10 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No advertisements yet</p>
          </div>
        ) : ads.map((ad: any) => {
          const isActive = ad.isActive && (!ad.startDate || new Date(ad.startDate) <= now) && (!ad.endDate || new Date(ad.endDate) >= now);
          return (
            <div key={ad.id} className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-border transition-all">
              <div className="h-32 bg-muted relative overflow-hidden">
                {ad.imageUrl ? (
                  <img src={ad.imageUrl} alt={ad.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="h-full flex items-center justify-center"><Megaphone className="h-8 w-8 text-muted-foreground" /></div>
                )}
                <div className="absolute top-2 left-2 flex gap-1.5">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-700 text-muted-foreground'}`}>{isActive ? '● Active' : '○ Inactive'}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-card/80 text-foreground">{ad.placement}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground text-sm truncate">{ad.title}</h3>
                <a href={ad.targetUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5 hover:text-emerald-400 transition-colors truncate">
                  <ExternalLink className="h-3 w-3 shrink-0" />{ad.targetUrl}
                </a>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><BarChart2 className="h-3 w-3" />{(ad.views ?? 0).toLocaleString()} imp.</span>
                    <span className="flex items-center gap-1"><MousePointer className="h-3 w-3" />{(ad.clicks ?? 0).toLocaleString()} clicks</span>
                  </div>
                  <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(ad)} className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-blue-400 transition-colors"><Pencil className="h-3.5 w-3.5" /></button>
                    <button onClick={() => handleDelete(ad.id)} className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-rose-400 transition-colors"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
