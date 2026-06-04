"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  FolderOpen,
  FileText,
  Megaphone,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  TrendingUp,
  Globe,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", labelNe: "ड्यासबोर्ड", href: "/admin", icon: LayoutDashboard },
  { label: "Articles", labelNe: "समाचारहरू", href: "/admin/articles", icon: Newspaper },
  { label: "Categories", labelNe: "श्रेणीहरू", href: "/admin/categories", icon: FolderOpen },
  { label: "Notices", labelNe: "सूचनाहरू", href: "/admin/notices", icon: FileText },
  { label: "Ads", labelNe: "विज्ञापन", href: "/admin/ads", icon: Megaphone },
  { label: "Push Alerts", labelNe: "प्रेश सूचना", href: "/admin/push", icon: Bell },
  { label: "Settings", labelNe: "सेटिङ", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 min-h-screen bg-background border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-4 sm:p-5 border-b border-border">
        <Link href="/" className="flex items-center group -ml-1 shrink-0">
          <img 
            src="/logo.png" 
            alt="Schoolchoun Jhapa Logo" 
            className="h-12 sm:h-16 w-auto transition-transform duration-300 group-hover:scale-105" 
          />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                isActive
                  ? "bg-rose-500/15 text-rose-400 shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-rose-500 rounded-r-full" />
              )}
              <item.icon className={`h-4.5 w-4.5 shrink-0 ${isActive ? "text-rose-400" : "text-muted-foreground group-hover:text-foreground"}`} />
              <span className="flex-1">{item.label}</span>
              <span className={`text-[10px] font-nepali ${isActive ? "text-rose-400/70" : "text-muted-foreground/50"}`}>
                {item.labelNe}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* User / Logout */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-muted mb-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-rose-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            A
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold text-foreground truncate">Admin User</div>
            <div className="text-[10px] text-muted-foreground truncate">admin@schoolchoun.com</div>
          </div>
        </div>
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
        >
          <LogOut className="h-3.5 w-3.5" />
          Return to Site
        </Link>
      </div>
    </aside>
  );
}
