"use client";

export default function NotificationModal({
  notification,
  onClose,
}: {
  notification: {
    type: "info" | "success" | "warning" | "error";
    title: string;
    message: string;
    actions?: React.ReactNode;
  };
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900">
          {notification.title}
        </h3>

        <p className="mt-2 text-sm text-gray-600">
          {notification.message}
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
          >
            Cancel
          </button>

          {notification.actions}
        </div>
      </div>
    </div>
  );
}
