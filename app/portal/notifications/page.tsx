"use client";

import { useState } from "react";
import { Bell, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NOTIFICATIONS as INITIAL_NOTIFICATIONS } from "@/lib/data/portal-demo";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-2xl font-bold text-brand-dark">Notifications</h1>
        <Button
          onClick={markAllRead}
          variant="outline"
          className="border-gray-300 text-brand-dark text-xs font-semibold rounded-md"
        >
          Mark all as read
        </Button>
      </div>
      <p className="text-gray-500 mb-8">
        {unreadCount > 0 ? `${unreadCount} unread notifications` : "You're all caught up."}
      </p>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex items-start gap-3 px-5 py-4 border-b border-gray-100 last:border-0 ${
              !n.read ? "bg-brand-primary-light/30" : ""
            }`}
          >
            <Bell className="w-4 h-4 text-brand-primary flex-shrink-0 mt-1" />
            <div className="flex-1">
              <p className="text-sm text-brand-dark">{n.text}</p>
              <p className="text-xs text-gray-400">{n.time}</p>
            </div>
            {!n.read && <Circle className="w-2 h-2 fill-brand-primary text-brand-primary flex-shrink-0 mt-2" />}
          </div>
        ))}
      </div>
    </div>
  );
}
