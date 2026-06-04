"use client";

import React, { useEffect, useState } from "react";
import { fetchArticles, fetchCategories, createArticle, updateArticle, deleteArticle } from "@/lib/api";
import { Newspaper, Plus, Search, Eye, Flame, Star, Pencil, Trash2, ChevronLeft, ChevronRight, Filter, X } from "lucide-react";

export default function AdminArticles() {
  const [articles, setArticles] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [filterCategory, setFilterCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "", titleNe: "", content: "", excerpt: "", image: "",
    categoryId: "", isBreaking: false, isFeatured: false, author: "",
  });

  const limit = 10;

  const load = async () => {
    setLoading(true);
    try {
      const [res, cats] = await Promise.all([
        fetchArticles({ page, limit, search: search || undefined, categoryId: filterCategory || undefined }),
        fetchCategories(),
      ]);
      setArticles(res?.data ?? []);
      setTotal(res?.meta?.total ?? 0);
      setTotalPages(res?.meta?.totalPages ?? 1);
      setCategories(Array.isArray(cats) ? cats : []);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { load(); }, [page, filterCategory]);

  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); setPage(1); load(); };

  const resetForm = () => {
    setForm({ title: "", titleNe: "", content: "", excerpt: "", image: "", categoryId: "", isBreaking: false, isFeatured: false, author: "" });
    setEditingId(null);
  };

  const openCreate = () => { resetForm(); setShowModal(true); };
  const openEdit = (a: any) => {
    setForm({
      title: a.title || "", titleNe: a.titleNe || "", content: a.content || "", excerpt: a.excerpt || "",
      image: a.image || "", categoryId: a.categoryId || a.category?.id || "", isBreaking: a.isBreaking || false,
      isFeatured: a.isFeatured || false, author: a.author || "",
    });
    setEditingId(a.id);
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      if (editingId) {
        const updated = await updateArticle(editingId, form);
        setArticles(prev => prev.map(a => a.id === editingId ? { ...a, ...updated } : a));
      } else {
        const created = await createArticle(form);
        setArticles(prev => [created, ...prev]);
        setTotal(t => t + 1);
      }
      setShowModal(false);
      resetForm();
    } catch {
      const fakeId = editingId || `art_${Date.now()}`;
      const cat = categories.find(c => c.id === (form.categoryId || editingId));
      const entry = { id: fakeId, ...form, category: cat, views: 0, createdAt: new Date().toISOString() };
      setArticles(prev => editingId ? prev.map(a => a.id === editingId ? entry : a) : [entry, ...prev]);
      if (!editingId) setTotal(t => t + 1);
      setShowModal(false);
      resetForm();
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this article?")) return;
    try { await deleteArticle(id); } catch {}
    setArticles(prev => prev.filter(a => a.id !== id));
    setTotal(t => t - 1);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-rose-400" /> Articles
          </h1>
          <p className="text-sm text-muted-foreground font-nepali mt-0.5">समाचारहरू व्यवस्थापन — {total} total</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-foreground text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-rose-500/20 hover:scale-[1.02]"
        >
          <Plus className="h-4 w-4" /> New Article
        </button>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border rounded-2xl p-4 flex flex-wrap gap-3">
        <form onSubmit={handleSearch} className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-rose-500 transition"
          />
        </form>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <select
            value={filterCategory}
            onChange={e => { setFilterCategory(e.target.value); setPage(1); }}
            className="text-sm bg-muted border border-input rounded-xl text-foreground px-3 py-2 focus:outline-none focus:ring-1 focus:ring-rose-500"
          >
            <option value="">All Categories</option>
            {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-6 pb-4 border-b border-border">
              <h2 className="text-lg font-bold text-foreground">{editingId ? "Edit Article" : "New Article"}</h2>
              <button onClick={() => { setShowModal(false); resetForm(); }} className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground"><X className="h-4 w-4" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Title (English)</label>
                  <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Article title..." className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-rose-500" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Title (Nepali)</label>
                  <input value={form.titleNe} onChange={e => setForm(p => ({ ...p, titleNe: e.target.value }))} placeholder="शीर्षक..." className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-rose-500 font-nepali" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Category</label>
                  <select value={form.categoryId} onChange={e => setForm(p => ({ ...p, categoryId: e.target.value }))} className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-rose-500">
                    <option value="">Select category</option>
                    {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Author</label>
                  <input value={form.author} onChange={e => setForm(p => ({ ...p, author: e.target.value }))} placeholder="Author name..." className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-rose-500" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Image URL</label>
                  <input value={form.image} onChange={e => setForm(p => ({ ...p, image: e.target.value }))} placeholder="https://..." className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-rose-500" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Excerpt</label>
                  <textarea value={form.excerpt} onChange={e => setForm(p => ({ ...p, excerpt: e.target.value }))} rows={2} placeholder="Short summary..." className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-rose-500 resize-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Content</label>
                  <textarea value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} rows={4} placeholder="Full article content..." className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-rose-500 resize-none" />
                </div>
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.isBreaking} onChange={e => setForm(p => ({ ...p, isBreaking: e.target.checked }))} className="rounded border-border text-rose-500 focus:ring-rose-500" />
                    <span className="text-sm text-foreground">Breaking News</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.isFeatured} onChange={e => setForm(p => ({ ...p, isFeatured: e.target.checked }))} className="rounded border-border text-amber-500 focus:ring-amber-500" />
                    <span className="text-sm text-foreground">Featured</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="flex gap-3 p-6 pt-4 border-t border-border">
              <button onClick={handleSave} disabled={saving} className="flex-1 bg-rose-500 hover:bg-rose-600 text-foreground text-sm font-semibold py-2.5 rounded-xl transition-all disabled:opacity-50">
                {saving ? "Saving..." : editingId ? "Update Article" : "Publish Article"}
              </button>
              <button onClick={() => { setShowModal(false); resetForm(); }} className="px-6 text-sm text-muted-foreground hover:text-foreground bg-muted rounded-xl transition-all">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th className="px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Article</th>
              <th className="px-4 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Category</th>
              <th className="px-4 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Badges</th>
              <th className="px-4 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Views</th>
              <th className="px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={5} className="px-5 py-4">
                    <div className="h-8 bg-muted rounded-lg animate-pulse w-full" />
                  </td>
                </tr>
              ))
            ) : articles.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center">
                  <Newspaper className="h-10 w-10 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">No articles found</p>
                  <p className="text-xs text-muted-foreground font-nepali mt-1">कुनै समाचार फेला परेन</p>
                </td>
              </tr>
            ) : (
              articles.map((a: any) => (
                <tr key={a.id} className="hover:bg-accent transition-colors group">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-14 rounded-lg overflow-hidden bg-muted shrink-0">
                        {a.image && <img src={a.image} alt="" className="h-full w-full object-cover" />}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground truncate max-w-[240px] font-nepali text-sm">{a.titleNe || a.title}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-[240px]">{a.title}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    {a.category && (
                      <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: a.category.bgColor, color: a.category.color }}>
                        {a.category.nameNe}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <div className="flex gap-1.5">
                      {a.isBreaking && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-400 flex items-center gap-1"><Flame className="h-2.5 w-2.5" />Breaking</span>}
                      {a.isFeatured && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 flex items-center gap-1"><Star className="h-2.5 w-2.5" />Featured</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden sm:table-cell">
                    <span className="text-sm text-muted-foreground flex items-center gap-1"><Eye className="h-3.5 w-3.5 text-muted-foreground" />{(a.views ?? 0).toLocaleString()}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openEdit(a)} className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-blue-500/20 hover:text-blue-400 transition-all">
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => handleDelete(a.id)} className="h-7 w-7 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:bg-rose-500/20 hover:text-rose-400 transition-all">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-5 py-4 border-t border-border flex items-center justify-between">
            <p className="text-xs text-muted-foreground">Page {page} of {totalPages} ({total} articles)</p>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40 transition-all">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40 transition-all">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
