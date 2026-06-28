"use client";

import { useState, useRef, useEffect } from "react";
import { IconMoreHorizontal } from "../icons";

export type RowMenuItem = {
  label: string;
  onClick: () => void;
  danger?: boolean;
};

export function RowMenu({ items }: { items: RowMenuItem[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [open]);

  return (
    <div className="relative flex-none" ref={ref}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="w-9 h-9 rounded-[9px] grid place-items-center text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-all"
      >
        <IconMoreHorizontal />
      </button>
      {open && (
        <div className="absolute right-0 top-[38px] z-20 bg-white border border-slate-200 rounded-[10px] shadow-lg py-1 w-[150px] text-left">
          {items.map((item, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                item.onClick();
                setOpen(false);
              }}
              className={`block w-full px-3 py-2 text-[12.5px] hover:bg-slate-50 font-medium ${
                item.danger ? "text-rose-600 hover:bg-rose-soft" : "text-slate-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
