"use client";

import { useEffect } from "react";

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  maxWidth = 480,
}: {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm grid place-items-center p-6"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[14px] shadow-lg w-full overflow-hidden animate-fade"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
          <div className="font-bold text-slate-900 text-[15px] flex-1">{title}</div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-[9px] grid place-items-center text-slate-500 hover:bg-slate-100 text-[18px]"
          >
            ×
          </button>
        </div>
        <div className="p-5">{children}</div>
        {footer && (
          <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex gap-2.5 justify-end">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
