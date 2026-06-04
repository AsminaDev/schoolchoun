"use client";

import React, { useState } from "react";
import { Settings, Save, Globe, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

export default function AdminSettings() {
  const { theme, setTheme } = useTheme();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Settings className="h-6 w-6 text-gray-400" /> Settings
        </h1>
        <p className="text-sm text-muted-foreground font-nepali mt-0.5">साइट सेटिङहरू व्यवस्थापन गर्नुहोस्</p>
      </div>

      {/* Site Name */}
      <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-bold text-foreground">Site Information</h2>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Site Name</label>
          <input defaultValue="स्कूलचौन झापा" className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Site Name (English)</label>
          <input defaultValue="Schoolchoun Jhapa" className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
        </div>
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Tagline</label>
          <input defaultValue="डिजिटल मिडिया र सार्वजनिक सूचना साझा गर्ने आधुनिक साझा प्लेटफर्म" className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-ring" />
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-bold text-foreground">Appearance</h2>
        <div className="flex items-center gap-4">
          <span className="text-xs font-semibold text-muted-foreground">Theme</span>
          <div className="flex gap-2">
            <button
              onClick={() => setTheme("light")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${theme === "light" ? "bg-accent text-foreground border border-border" : "bg-muted text-muted-foreground border border-transparent hover:text-foreground"}`}
            >
              <Sun className="h-4 w-4" /> Light
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${theme === "dark" ? "bg-accent text-foreground border border-border" : "bg-muted text-muted-foreground border border-transparent hover:text-foreground"}`}
            >
              <Moon className="h-4 w-4" /> Dark
            </button>
          </div>
        </div>
      </div>

      {/* Language */}
      <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-bold text-foreground flex items-center gap-2"><Globe className="h-4 w-4" /> Default Language</h2>
        <select className="w-full max-w-xs px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground focus:outline-none focus:ring-1 focus:ring-ring">
          <option value="ne">Nepali (नेपाली)</option>
          <option value="en">English</option>
        </select>
      </div>

      {/* Save */}
      <button onClick={handleSave} className="flex items-center gap-2 bg-foreground text-background hover:opacity-90 text-sm font-semibold px-6 py-2.5 rounded-xl transition-all">
        <Save className="h-4 w-4" /> {saved ? "Saved!" : "Save Settings"}
      </button>
    </div>
  );
}
