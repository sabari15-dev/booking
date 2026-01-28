// NotificationItem.tsx
"use client";

import React from "react";
import type { NotificationItemType } from "./notificationsData";

interface Props {
  item: NotificationItemType;
  onDelete: (id: string) => void;
}

export default function NotificationItem({ item, onDelete }: Props) {
  const { id, title, description, timeAgo, type, read } = item;

  const Icon = () => {
    // simple inline SVG icons — no external library required
    switch (type) {
      case "pending":
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <circle cx="12" cy="12" r="9" fill="#FFF7ED" />
            <path d="M12 7v6l3 2" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case "confirmed":
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" fill="#ECFDF5" />
            <path d="M9 12.5l1.8 1.8L15 10" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
      case "wallet":
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="7" width="18" height="11" rx="2" fill="#ECFDF5" />
            <circle cx="18.5" cy="12.5" r="1.8" fill="#059669" />
          </svg>
        );
      case "cancelled":
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" fill="#FFF1F2" />
            <path d="M8 8l8 8M16 8l-8 8" stroke="#EF4444" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        );
      case "policy":
      default:
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" fill="#EFF6FF" />
            <path d="M12 8v4l2 2" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        );
    }
  };

  return (
    <div
      className={`px-6 py-4 hover:bg-gray-50 transition-colors flex items-start gap-3 ${
        !read ? "bg-orange-50" : "bg-white"
      }`}
    >
      <div className="mt-0.5">
        <Icon />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 text-sm leading-snug">{title}</h4>
        <p className="text-xs text-gray-600 mt-1 leading-relaxed">{description}</p>
        <p className="text-xs text-gray-500 mt-2">{timeAgo}</p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {!read && <span className="w-2 h-2 bg-orange-500 rounded-full" aria-hidden />}
        <button
          onClick={() => onDelete(id)}
          className="text-gray-300 hover:text-gray-500 transition-colors p-1"
          aria-label={`Delete notification ${id}`}
          title="Delete"
        >
          {/* Trash icon inline */}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="block">
            <path d="M3 6h18" stroke="#9CA3AF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="#9CA3AF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" stroke="#9CA3AF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10 11v6M14 11v6" stroke="#9CA3AF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
