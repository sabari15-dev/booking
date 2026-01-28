"use client";

export default function Toast({ message }: { message: string }) {
  return (
    <div className="fixed bottom-6 right-6 bg-black text-white px-6 py-3 rounded-lg shadow-lg animate-slideUp z-9999">
      {message}
    </div>
  );
}
