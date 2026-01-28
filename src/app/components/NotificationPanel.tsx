"use client";

interface NotificationsPanelProps {
  open: boolean;
  onClose: () => void;
}

export default function NotificationsPanel({ open, onClose }: NotificationsPanelProps) {
  if (!open) return null;

  return (
    <>
      {/* BACKDROP */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 z-40"
      />

      {/* PANEL */}
      <div className="
        fixed top-0 right-0 h-full w-[380px] bg-white rounded-l-xl shadow-xl z-50
        animate-slideIn
        flex flex-col
      ">
        {/* HEADER */}
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Notifications</h2>

            <button onClick={onClose}>
              <img src="/icons/close.svg" className="w-5 h-5" />
            </button>
          </div>

          <p className="text-sm text-gray-500">
            View your recent notifications and updates
          </p>
        </div>

        {/* SAMPLE LIST */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">

          {/* Example Notification */}
          <div className="space-y-1 border-b pb-4">
            <p className="font-medium">Booking Pending Approval</p>
            <p className="text-sm text-gray-600">Your train booking BK001236 is waiting for admin approval</p>
            <p className="text-xs text-gray-400">2 hours ago</p>
          </div>

          <div className="space-y-1 border-b pb-4">
            <p className="font-medium">Booking Confirmed</p>
            <p className="text-sm text-gray-600">Your flight booking BK001234 has been confirmed</p>
            <p className="text-xs text-gray-400">1 day ago</p>
          </div>

        </div>

        {/* FOOTER */}
        <button className="w-full py-3 text-[#EF7D05] border-t font-medium hover:bg-gray-50">
          View All Notifications
        </button>
      </div>
    </>
  );
}
