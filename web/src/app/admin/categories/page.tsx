"use client";

import React, { useEffect, useState } from "react";
import { fetchCategories, createCategory, updateCategory, deleteCategory } from "@/lib/api";
import { FolderOpen, Plus, Pencil, Trash2 } from "lucide-react";

export default function AdminCategories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: "", nameNe: "", slug: "", color: "#e11d48", bgColor: "#ffe4e6" });

  const load = () => {
    setLoading(true);
    fetchCategories().then(d => { setCategories(Array.isArray(d) ? d : []); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const slugify = (v: string) => v.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  const resetForm = () => { setForm({ name: "", nameNe: "", slug: "", color: "#e11d48", bgColor: "#ffe4e6" }); setEditingId(null); };

  const handleSave = async () => {
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      if (editingId) {
        await updateCategory(editingId, form);
        setCategories(prev => prev.map(c => c.id === editingId ? { ...c, ...form } : c));
      } else {
        const created = await createCategory(form);
        setCategories(prev => [...prev, created]);
      }
      resetForm();
      setShowForm(false);
    } catch {
      const fakeId = editingId || `cat_${Date.now()}`;
      const entry = { id: fakeId, ...form };
      setCategories(prev => editingId ? prev.map(c => c.id === editingId ? entry : c) : [...prev, entry]);
      resetForm();
      setShowForm(false);
    }
    setSaving(false);
  };

  const handleEdit = (cat: any) => {
    setForm({ name: cat.name, nameNe: cat.nameNe, slug: cat.slug, color: cat.color, bgColor: cat.bgColor });
    setEditingId(cat.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    try {
      await deleteCategory(id);
    } catch {}
    setCategories(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><FolderOpen className="h-6 w-6 text-blue-400" />Categories</h1>
          <p className="text-sm text-muted-foreground font-nepali mt-0.5">श्रेणीहरू व्यवस्थापन — {categories.length} total</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-foreground text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-500/20">
          <Plus className="h-4 w-4" /> New Category
        </button>
      </div>

      {/* Create Form */}
      {showForm && (
        <div className="bg-card border border-blue-500/30 rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-foreground">{editingId ? "Edit Category" : "Create New Category"}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Name (English)", key: "name" },
              { label: "Name (Nepali)", key: "nameNe" },
            ].map(f => (
              <div key={f.key}>
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">{f.label}</label>
                <input
                  value={(form as any)[f.key]}
                  onChange={e => setForm(prev => ({
                    ...prev,
                    [f.key]: e.target.value,
                    ...(f.key === "name" ? { slug: slugify(e.target.value) } : {}),
                  }))}
                  className="w-full px-3 py-2 text-sm bg-muted border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            ))}
            <div>
              <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Slug</label>
              <input value={form.slug} readOnly className="w-full px-3 py-2 text-sm bg-muted/50 border border-border rounded-xl text-muted-foreground" />
            </div>
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Text Color</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={form.color} onChange={e => setForm(p => ({ ...p, color: e.target.value }))} className="h-9 w-12 rounded-lg border border-border bg-muted cursor-pointer p-0.5" />
                  <input value={form.color} onChange={e => setForm(p => ({ ...p, color: e.target.value }))} className="flex-1 px-3 py-2 text-sm bg-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-blue-500" />
                </div>
              </div>
              <div className="flex-1">
                <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Background Color</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={form.bgColor} onChange={e => setForm(p => ({ ...p, bgColor: e.target.value }))} className="h-9 w-12 rounded-lg border border-border bg-muted cursor-pointer p-0.5" />
                  <input value={form.bgColor} onChange={e => setForm(p => ({ ...p, bgColor: e.target.value }))} className="flex-1 px-3 py-2 text-sm bg-muted border border-border rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-blue-500" />
                </div>
              </div>
            </div>
          </div>
          {/* Preview */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">Preview:</span>
            <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: form.bgColor, color: form.color }}>
              {form.nameNe || form.name || "Category Name"}
            </span>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={handleSave} disabled={saving} className="flex-1 bg-blue-600 hover:bg-blue-700 text-foreground text-sm font-semibold py-2.5 rounded-xl transition-all disabled:opacity-50">
              {saving ? "Saving..." : editingId ? "Update Category" : "Save Category"}
            </button>
            <button onClick={() => { resetForm(); setShowForm(false); }} className="px-5 text-sm text-muted-foreground hover:text-foreground bg-muted rounded-xl transition-all">Cancel</button>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {loading ? Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-24 bg-card border border-border rounded-2xl animate-pulse" />
        )) : categories.length === 0 ? (
          <div className="col-span-full bg-card border border-border rounded-2xl p-12 text-center">
            <FolderOpen className="h-10 w-10 text-gray-700 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No categories yet</p>
            <p className="text-xs text-muted-foreground font-nepali mt-1">कुनै श्रेणी छैन</p>
          </div>
        ) : categories.map((cat: any) => (
          <div key={cat.id} className="bg-card border border-border rounded-2xl p-4 group hover:border-border transition-all">
            <div className="flex items-start justify-between mb-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: cat.bgColor, color: cat.color }}>{cat.nameNe}</span>
              <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleEdit(cat)} className="h-6 w-6 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-blue-400 transition-colors"><Pencil className="h-3 w-3" /></button>
                <button onClick={() => handleDelete(cat.id)} className="h-6 w-6 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-rose-400 transition-colors"><Trash2 className="h-3 w-3" /></button>
              </div>
            </div>
            <p className="text-sm font-semibold text-foreground">{cat.name}</p>
            <p className="text-xs text-muted-foreground mt-0.5 font-mono">/{cat.slug}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
