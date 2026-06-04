"use client";

import React, { useState } from "react";
import { Bell, Send, AlertTriangle, Info, Megaphone } from "lucide-react";
import { api } from "@/lib/api";

export default function AdminPush() {
  const [form, setForm] = useState({ title: "", message: "", type: "GENERAL" });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setResult(null);
    try {
      await api.post("/notifications/global", form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setResult({ ok: true, msg: "Push notification sent successfully!" });
      setForm({ title: "", message: "", type: "GENERAL" });
    } catch (err: any) {
      setResult({ ok: false, msg: err?.response?.data?.message || "Failed to send. Make sure Firebase is configured." });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2"><Bell className="h-6 w-6 text-violet-400" />Push Notifications</h1>
        <p className="text-sm text-muted-foreground font-nepali mt-0.5">सबै प्रयोगकर्तालाई सूचना पठाउनुहोस्</p>
      </div>

      {/* Info Banner */}
      <div className="bg-violet-500/10 border border-violet-500/30 rounded-2xl p-4 flex gap-3">
        <Info className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-violet-300">Firebase Cloud Messaging</p>
          <p className="text-xs text-violet-400/70 mt-1">Notifications will be sent to all subscribed users. Make sure <code className="bg-violet-900/50 px-1 rounded">FIREBASE_SERVICE_ACCOUNT_KEY</code> is set in the API environment.</p>
        </div>
      </div>

      {/* Send Form */}
      <form onSubmit={handleSend} className="bg-card border border-border rounded-2xl p-6 space-y-5">
        <h2 className="text-sm font-bold text-foreground">Send Global Notification</h2>

        {/* Type selector */}
        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-2">Alert Type</label>
          <div className="flex gap-2 flex-wrap">
            {[
              { value: "GENERAL", label: "General", icon: Megaphone, color: "violet" },
              { value: "BREAKING_NEWS", label: "Breaking News", icon: AlertTriangle, color: "rose" },
              { value: "EMERGENCY", label: "Emergency", icon: AlertTriangle, color: "amber" },
            ].map(t => (
              <button
                key={t.value}
                type="button"
                onClick={() => setForm(p => ({ ...p, type: t.value }))}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  form.type === t.value
                    ? t.color === "rose" ? "bg-rose-500/20 text-rose-400 border-rose-500/40"
                      : t.color === "amber" ? "bg-amber-500/20 text-amber-400 border-amber-500/40"
                      : "bg-violet-500/20 text-violet-400 border-violet-500/40"
                    : "bg-muted text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                <t.icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Notification Title</label>
          <input
            required
            value={form.title}
            onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
            placeholder="Breaking News: झापामा भूकम्प..."
            className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-violet-500 font-nepali"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-muted-foreground block mb-1.5">Message Body</label>
          <textarea
            required
            rows={4}
            value={form.message}
            onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
            placeholder="Notification body text here..."
            className="w-full px-3 py-2 text-sm bg-muted border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-violet-500 resize-none"
          />
        </div>

        {/* Preview Card */}
        {(form.title || form.message) && (
          <div className="bg-muted rounded-xl p-4 border border-border">
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2">Preview</p>
            <div className="flex gap-3 items-start">
              <div className="h-8 w-8 rounded-lg bg-rose-500 flex items-center justify-center shrink-0">
                <Bell className="h-4 w-4 text-foreground" />
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{form.title || "Title"}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{form.message || "Body text..."}</p>
              </div>
            </div>
          </div>
        )}

        {result && (
          <div className={`p-3 rounded-xl text-sm font-medium ${result.ok ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'}`}>
            {result.msg}
          </div>
        )}

        <button
          type="submit"
          disabled={sending}
          className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-foreground text-sm font-semibold py-3 rounded-xl transition-all shadow-lg shadow-violet-500/20"
        >
          <Send className="h-4 w-4" />
          {sending ? "Sending..." : "Send to All Users"}
        </button>
      </form>
    </div>
  );
}
