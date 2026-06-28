"use client";

import { IconMenu, IconSearch, IconBell, IconHelp } from "./icons";

interface TopBarProps {
  onToggleSidebar: () => void;
}

export default function TopBar({ onToggleSidebar }: TopBarProps) {
  return (
    <header className="h-[62px] flex-none bg-white/85 backdrop-blur-sm border-b border-slate-200 flex items-center gap-4 px-6">
      <button
        onClick={onToggleSidebar}
        className="w-9 h-9 rounded-[9px] grid place-items-center text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-800"
      >
        <IconMenu />
      </button>

      <div className="flex-1 max-w-[560px] relative">
        <IconSearch className="absolute left-[13px] top-[11px] w-[18px] h-[18px] text-slate-400" />
        <input
          type="text"
          placeholder="Search documents, projects, companies…"
          className="w-full h-10 rounded-[10px] border border-slate-200 bg-white pl-10 pr-[52px] text-[13.5px] text-slate-800 placeholder-slate-400 transition-all focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]"
        />
        <span className="absolute right-[10px] top-[9px] text-[11px] text-slate-400 border border-slate-200 rounded-[6px] px-[7px] py-[2px] font-semibold bg-slate-50">
          ⌘K
        </span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative">
          <button className="w-9 h-9 rounded-[9px] grid place-items-center text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-all">
            <IconBell />
          </button>
          <span className="absolute top-[7px] right-[8px] w-[7px] h-[7px] rounded-full bg-rose-600 border-2 border-white" />
        </div>
        <button className="w-9 h-9 rounded-[9px] grid place-items-center text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-all">
          <IconHelp />
        </button>
        <div className="w-px h-[26px] bg-slate-200 mx-1" />
        <button className="flex items-center gap-[9px] py-[5px] pr-[7px] pl-[5px] rounded-[30px] border border-slate-200 bg-white transition-all hover:shadow-sm">
          <span className="w-[30px] h-[30px] rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white grid place-items-center font-bold text-[12px]">
            AK
          </span>
          <span className="text-[13px] font-semibold text-slate-700">Ahmed</span>
        </button>
      </div>
    </header>
  );
}
