"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, X, User, Globe, LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

const NAV_LINKS = [
  { href: "/", label: "Home", labelNe: "गृह" },
  { href: "/category/politics", label: "Politics", labelNe: "राजनीति" },
  { href: "/category/education", label: "Education", labelNe: "शिक्षा" },
  { href: "/category/sports", label: "Sports", labelNe: "खेलकुद" },
  { href: "/category/technology", label: "Tech", labelNe: "प्रविधि" },
  { href: "/category/local-news", label: "Local", labelNe: "स्थानीय" },
  { href: "/notices", label: "Notices", highlight: true, labelNe: "सूचना" },
  { href: "/events", label: "Events", labelNe: "कार्यक्रम" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { lang, toggleLanguage } = useLanguage();
  const [mounted, setMounted] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [currentDate, setCurrentDate] = React.useState("");

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (mounted) {
      setCurrentDate(new Date().toLocaleDateString(lang === "ne" ? "ne-NP" : "en-US", {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
      }));
    }
  }, [lang, mounted]);

  if (!mounted) return null;

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-4 pt-1.5 sm:pt-3 pb-1 sm:pb-2">
      {/* Glass Container */}
      <div className="relative mx-auto max-w-7xl rounded-2xl sm:rounded-3xl bg-background/90 backdrop-blur-2xl shadow-[0_8px_32px_-4px_rgba(0,0,0,0.08)] dark:shadow-[0_8px_32px_-4px_rgba(0,0,0,0.3)] border border-border/60 px-3 sm:px-5 py-2 sm:py-3.5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
              <img 
                src="/logo.png" 
                alt="Schoolchoun" 
                className="h-10 sm:h-12 w-auto"
              />
            </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-1.5 text-sm font-medium rounded-xl transition-all whitespace-nowrap",
                    isActive
                      ? "bg-primary/10 text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                    link.highlight && "text-primary font-bold"
                  )}
                >
                  {lang === "ne" ? link.labelNe : link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-1">
            {/* Language Switch */}
            <button
              onClick={toggleLanguage}
              className="flex h-8 sm:h-9 items-center gap-1 px-2 sm:px-2.5 rounded-xl text-[11px] sm:text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            >
              <Globe className="h-3 sm:h-3.5 w-3 sm:w-3.5" />
              <span>{lang === "ne" ? "English" : "नेपाली"}</span>
            </button>

            {/* Search & Theme Container */}
            <div className="flex items-center gap-0.5 rounded-2xl bg-muted/50 border border-border/50 px-1 sm:px-1.5 py-1">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="flex h-8 sm:h-9 w-8 sm:w-9 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all"
              >
                <Search className="h-4 sm:h-[18px] w-4 sm:w-[18px]" />
              </button>
              <span className="h-4 sm:h-5 w-px bg-border" />
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex h-8 sm:h-9 w-8 sm:w-9 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all"
              >
                {theme === "dark" ? <span className="text-base sm:text-lg">☀️</span> : <span className="text-base sm:text-lg">🌙</span>}
              </button>
            </div>

            {/* Login */}
            <Link
              href="/login"
              className="hidden sm:flex h-9 items-center gap-1.5 rounded-xl bg-foreground dark:bg-foreground px-3.5 text-xs font-semibold text-background dark:text-background hover:opacity-90 transition-all"
            >
              <User className="h-3.5 w-3.5" />
              {lang === "ne" ? "साइन इन" : "Sign In"}
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex lg:hidden h-9 sm:h-10 w-9 sm:w-10 items-center justify-center rounded-xl sm:rounded-2xl bg-muted hover:bg-muted/80 transition-all"
              aria-label="Menu"
            >
              <div className="flex flex-col gap-[3px] sm:gap-[4px]">
                <span className={`block h-[2px] w-4 sm:w-[18px] rounded-full bg-foreground/60 transition-all ${menuOpen ? "rotate-45 translate-y-[5px] sm:translate-y-[6px]" : ""}`} />
                <span className={`block h-[2px] w-4 sm:w-[18px] rounded-full bg-foreground/60 transition-all ${menuOpen ? "opacity-0" : ""}`} />
                <span className={`block h-[2px] w-4 sm:w-[18px] rounded-full bg-foreground/60 transition-all ${menuOpen ? "-rotate-45 -translate-y-[5px] sm:-translate-y-[6px]" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Search Drawer */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 max-w-7xl"
          >
            <div className="rounded-2xl bg-background/80 backdrop-blur-2xl border border-border/50 p-3 shadow-lg">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={lang === "ne" ? "लेख, विधा वा सूचना खोज्नुहोस्..." : "Search articles, categories..."}
                  className="w-full bg-muted pl-10 pr-4 py-2.5 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30"
                  autoFocus
            />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
              onClick={() => setMenuOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed right-3 top-3 bottom-3 z-50 w-[300px] rounded-3xl bg-background/95 backdrop-blur-2xl border border-border/50 shadow-2xl p-6 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-semibold text-muted-foreground tracking-wider uppercase">
                  {lang === "ne" ? "मेनु" : "Navigation"}
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="h-8 w-8 rounded-xl bg-muted flex items-center justify-center hover:bg-muted/80 transition-all"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "block px-4 py-3 rounded-2xl text-sm font-medium transition-all",
                        isActive
                          ? "bg-primary/10 text-primary shadow-sm"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                        link.highlight && "font-bold"
                      )}
                    >
                      {lang === "ne" ? link.labelNe : link.label}
                    </Link>
                  );
                })}
              </nav>

              {/* Footer */}
              <div className="pt-4 border-t border-border space-y-2">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-all"
                >
                  <Globe className="h-5 w-5 text-muted-foreground" />
                  {lang === "ne" ? "वेबसाइट हेर्नुहोस्" : "Visit Site"}
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium bg-foreground text-background hover:opacity-90 transition-all"
                >
                  <LogOut className="h-5 w-5" />
                  {lang === "ne" ? "साइन इन" : "Sign In"}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
