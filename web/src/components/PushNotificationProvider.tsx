"use client";

import React, { useEffect, useState } from "react";
import { requestForToken, onMessageListener } from "@/lib/firebase";
import { Bell, X } from "lucide-react";

export function PushNotificationProvider({ children }: { children: React.ReactNode }) {
  const [notification, setNotification] = useState<{ title: string; body: string } | null>(null);

  useEffect(() => {
    // Request permission and token on load
    const setupFCM = async () => {
      const token = await requestForToken();
      if (token) {
        // Here we'd send the token to our backend /users/fcm-token endpoint
        console.log("FCM setup complete");
      }
    };

    setupFCM();

    // Listen for incoming messages when app is in foreground
    const listen = async () => {
      try {
        const payload: any = await onMessageListener();
        setNotification({
          title: payload?.notification?.title || "New Notification",
          body: payload?.notification?.body || "",
        });

        // Auto-dismiss after 5 seconds
        setTimeout(() => {
          setNotification(null);
        }, 5000);
      } catch (err) {
        console.log("Failed to listen to FCM", err);
      }
    };

    listen();
  }, []);

  return (
    <>
      {children}
      {/* Toast Overlay for Push Notifications */}
      {notification && (
        <div className="fixed bottom-4 right-4 z-50 bg-primary text-white p-4 rounded-xl shadow-2xl animate-in slide-in-from-bottom-5 max-w-sm flex gap-3">
          <div className="bg-white/20 p-2 rounded-lg h-fit shrink-0">
            <Bell className="h-5 w-5 text-white animate-pulse" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-sm font-nepali leading-tight">{notification.title}</h4>
            <p className="text-xs text-white/90 mt-1 font-sans line-clamp-2">{notification.body}</p>
          </div>
          <button 
            onClick={() => setNotification(null)}
            className="text-white/60 hover:text-white shrink-0 self-start"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
