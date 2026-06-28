"use client";
import { useState } from "react";

export default function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      onClick={() => setOn(!on)}
      className={`w-[38px] h-[22px] rounded-[20px] relative flex-none transition-colors duration-200 ${on ? "bg-teal-600" : "bg-slate-300"}`}
    >
      <span
        className={`absolute top-[2px] w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-all duration-200 ${on ? "left-[18px]" : "left-[2px]"}`}
      />
    </button>
  );
}
