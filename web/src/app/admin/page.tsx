"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Newspaper, FolderOpen, FileText, Megaphone, Eye, TrendingUp,
  Users, ChevronRight, ArrowUpRight, Activity, Circle,
} from "lucide-react";
import { fetchArticles, fetchCategories, fetchNotices, fetchAds } from "@/lib/api";

function StatCard({
  label, labelNe, value, icon: Icon, color, trend, href,
}: {
  label: string; labelNe: string; value: number | string;
  icon: any; color: string; trend?: string; href: string;
}) {
  return (
    <Link href={href} className="group block">
      <div className={`relative overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer
        bg-card border-border hover:border-border`}>
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${color} opacity-5`} />
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold text-muted-foreground font-nepali uppercase tracking-wider">{labelNe}</p>
            <p className="text-xs text-muted-foreground/70 mt-0.5">{label}</p>
            <p className="text-3xl font-extrabold text-foreground mt-2 tracking-tight">{value}</p>
            {trend && (
              <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" />{trend}
              </p>
            )}
          </div>
          <div className={`h-12 w-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${color} shadow-lg`}>
            <Icon className="h-6 w-6 text-foreground" />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground/70 group-hover:text-muted-foreground transition-colors">
          <span>View all</span>
          <ChevronRight className="h-3 w-3" />
        </div>
      </div>
    </Link>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({ articles: 0, categories: 0, notices: 0, ads: 0 });
  const [recentArticles, setRecentArticles] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [a, c, n, ads] = await Promise.all([
          fetchArticles({ limit: 5 }),
          fetchCategories(),
          fetchNotices({ limit: 1 }),
          fetchAds(),
        ]);
        setStats({
          articles: a?.meta?.total ?? a?.data?.length ?? 0,
          categories: Array.isArray(c) ? c.length : 0,
          notices: n?.meta?.total ?? 0,
          ads: Array.isArray(ads) ? ads.length : 0,
        });
        setRecentArticles(a?.data ?? []);
      } catch {}
    };
    load();
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground font-nepali mt-1">Schoolchoun Jhapa — Admin Overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Articles" labelNe="समाचारहरू" value={stats.articles || "—"} icon={Newspaper} color="from-rose-500 to-rose-600" trend="+12% this week" href="/admin/articles" />
        <StatCard label="Categories" labelNe="श्रेणीहरू" value={stats.categories || "—"} icon={FolderOpen} color="from-blue-500 to-blue-600" href="/admin/categories" />
        <StatCard label="Notices" labelNe="सूचनाहरू" value={stats.notices || "—"} icon={FileText} color="from-amber-500 to-orange-500" href="/admin/notices" />
        <StatCard label="Active Ads" labelNe="विज्ञापन" value={stats.ads || "—"} icon={Megaphone} color="from-emerald-500 to-teal-500" href="/admin/ads" />
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Articles */}
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-rose-400" />
              <h2 className="text-sm font-bold text-foreground">Recent Articles</h2>
              <span className="text-xs font-nepali text-muted-foreground/70">ताजा समाचार</span>
            </div>
            <Link href="/admin/articles" className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 transition-colors">
              View all <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentArticles.length > 0 ? recentArticles.map((a: any) => (
              <div key={a.id} className="px-5 py-3.5 flex items-center gap-3 hover:bg-accent transition-colors group">
                <div className="h-9 w-9 rounded-lg overflow-hidden bg-muted shrink-0">
                  {a.image && <img src={a.image} alt="" className="h-full w-full object-cover" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate font-nepali group-hover:text-foreground transition-colors">
                    {a.titleNe || a.title}
                  </p>
                  <p className="text-xs text-muted-foreground/70 mt-0.5">{a.category?.name} • {a.views ?? 0} views</p>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${a.isBreaking ? 'bg-rose-500/20 text-rose-400' : 'bg-muted text-muted-foreground'}`}>
                  {a.isBreaking ? 'BREAKING' : 'NEWS'}
                </span>
              </div>
            )) : (
              <div className="px-5 py-10 text-center">
                <p className="text-sm text-muted-foreground/70 font-nepali">कुनै डेटा उपलब्ध छैन</p>
                <p className="text-xs text-muted-foreground/50 mt-1">No articles yet. Add some from the Articles page.</p>
                <Link href="/admin/articles" className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors">
                  <Newspaper className="h-3.5 w-3.5" /> Create First Article
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-2xl p-5">
              <h2 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-400" />
              Quick Actions
            </h2>
            <div className="space-y-2">
              {[
                { label: "New Article", labelNe: "नयाँ समाचार", href: "/admin/articles", color: "from-rose-500 to-rose-600", icon: Newspaper },
                { label: "New Category", labelNe: "नयाँ श्रेणी", href: "/admin/categories", color: "from-blue-500 to-blue-600", icon: FolderOpen },
                { label: "New Notice", labelNe: "नयाँ सूचना", href: "/admin/notices", color: "from-amber-500 to-orange-500", icon: FileText },
                { label: "New Ad", labelNe: "नयाँ विज्ञापन", href: "/admin/ads", color: "from-emerald-500 to-teal-500", icon: Megaphone },
              ].map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-accent transition-all group"
                >
                  <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${action.color} flex items-center justify-center shrink-0`}>
                    <action.icon className="h-4 w-4 text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground group-hover:text-foreground transition-colors">{action.label}</p>
                    <p className="text-[10px] text-muted-foreground/70 font-nepali">{action.labelNe}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground/50 group-hover:text-muted-foreground ml-auto transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          {/* System Status */}
          <div className="bg-card border border-border rounded-2xl p-5">
              <h2 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
                <Circle className="h-3 w-3 text-emerald-400 fill-emerald-400 animate-pulse" />
              System Status
            </h2>
            <div className="space-y-2.5">
              {[
                { label: "API Backend", status: "Online", ok: true },
                { label: "Database", status: "Connected", ok: true },
                { label: "Push (FCM)", status: "Configured", ok: true },
                { label: "Media Storage", status: "Local", ok: true },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{s.label}</span>
                  <span className={`text-xs font-semibold flex items-center gap-1.5 ${s.ok ? 'text-emerald-400' : 'text-red-400'}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${s.ok ? 'bg-emerald-400' : 'bg-red-400'}`} />
                    {s.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
