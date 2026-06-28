"use client";

import { useState } from "react";
import {
  IconGrid, IconBuilding, IconTag, IconUsers, IconShield,
  IconActivity, IconCog, IconUpload, IconFolder, IconClock,
  IconFile, IconLogo, IconChevronDown,
} from "./icons";
import { useStore } from "@/lib/store";

type PersonaView = "admin" | "entry" | "mgmt";

interface SidebarProps {
  persona: PersonaView;
  collapsed: boolean;
  adminScreen?: string;
  onAdminNav?: (screen: string) => void;
  entryScreen?: string;
  onEntryNav?: (screen: string) => void;
  mgmtScreen?: string;
  onMgmtNav?: (screen: string) => void;
}

const ADMIN_SCREENS: Record<string, string> = {
  Dashboard:       "dashboard",
  Subsidiaries:    "subsidiaries",
  Categories:      "categories",
  "Users & Roles": "users",
  Permissions:     "permissions",
  Settings:        "settings",
};

const ENTRY_SCREENS: Record<string, string> = {
  "My Projects": "projects",
  Upload:  "upload",
  Folders: "folders",
  Recent:  "recent",
  Drafts:  "drafts",
  Tags:    "tags",
};

const MGMT_SCREENS: Record<string, string> = {
  Overview:     "overview",
  Analytics:    "analytics",
  "By Company": "bycompany",
  Reports:      "reports",
  "All Projects": "allprojects",
  Timeline:     "timeline",
};

const ICONS: Record<string, React.ReactNode> = {
  grid: <IconGrid />,
  building: <IconBuilding />,
  tag: <IconTag />,
  users: <IconUsers />,
  shield: <IconShield />,
  activity: <IconActivity />,
  cog: <IconCog />,
  upload: <IconUpload />,
  folder: <IconFolder />,
  clock: <IconClock />,
  file: <IconFile />,
};

export default function Sidebar({
  persona, collapsed, adminScreen = "dashboard", onAdminNav,
  entryScreen = "projects", onEntryNav,
  mgmtScreen = "overview", onMgmtNav,
}: SidebarProps) {
  const store = useStore();
  const cfg = persona === "admin"
    ? { role: "Super Administrator", items: [
        { g: "Platform" },
        { i: "grid", t: "Dashboard" },
        { i: "building", t: "Subsidiaries", c: String(store.subsidiaries.length) },
        { i: "tag", t: "Categories", c: String(store.categories.length) },
        { i: "users", t: "Users & Roles", c: String(store.users.length) },
        { g: "Governance" },
        { i: "shield", t: "Permissions" },
        { i: "cog", t: "Settings" },
      ]}
    : persona === "entry"
    ? { role: "Data Entry Specialist", items: [
        { g: "Workspace" },
        { i: "grid", t: "My Projects" },
        { i: "upload", t: "Upload" },
        { i: "folder", t: "Folders", c: String(store.projects.length) },
        { i: "clock", t: "Recent" },
        { g: "Library" },
        { i: "file", t: "Drafts", c: String(store.documents.filter(d => d.status === "Draft").length) },
        { i: "tag", t: "Tags", c: String(store.tags.length) },
      ]}
    : { role: "Top Management", items: [
        { g: "Insights" },
        { i: "grid", t: "Overview" },
        { i: "activity", t: "Analytics" },
        { i: "building", t: "By Company" },
        { i: "file", t: "Reports" },
        { g: "Portfolio" },
        { i: "folder", t: "All Projects", c: String(store.projects.length) },
        { i: "clock", t: "Timeline" },
      ]};

  const [switcherOpen, setSwitcherOpen] = useState(false);
  const currentSub = store.subsidiaries.find(s => s.id === store.currentSubsidiaryId);

  return (
    <aside className="bg-slate-900 text-slate-300 flex flex-col overflow-hidden">
      {/* Top */}
      <div className="px-4 pt-[18px] pb-[10px]">
        <div className="flex items-center gap-[11px] text-white font-extrabold text-[17px] tracking-[0.2px]">
          <span className="w-[34px] h-[34px] rounded-[10px] bg-gradient-to-br from-teal-600 to-indigo-600 grid place-items-center flex-none shadow-[0_4px_12px_rgba(79,70,229,0.4)]">
            <IconLogo />
          </span>
          {!collapsed && <span>Archova</span>}
        </div>
      </div>

      {/* Company switcher */}
      <div className="mx-3 my-[6px] relative">
        <div
          onClick={() => !collapsed && setSwitcherOpen(!switcherOpen)}
          className={`bg-white/[0.05] border border-white/[0.08] rounded-[11px] p-[9px] flex items-center gap-[10px] cursor-pointer hover:bg-white/[0.09] transition-all ${collapsed ? "justify-center" : ""}`}
        >
          <span className="w-[30px] h-[30px] rounded-lg text-white font-extrabold grid place-items-center flex-none text-[13px]" style={{ background: currentSub?.color ?? "#4F46E5" }}>
            {currentSub?.abbr ?? "M"}
          </span>
          {!collapsed && (
            <>
              <div className="min-w-0">
                <div className="text-[10px] text-slate-400 uppercase tracking-[0.1em]">Workspace</div>
                <div className="text-[13px] text-white font-semibold truncate">{currentSub?.name ?? "Meridian Group"}</div>
              </div>
              <span className="ml-auto text-slate-400">
                <IconChevronDown />
              </span>
            </>
          )}
        </div>
        {switcherOpen && !collapsed && (
          <div className="absolute left-0 right-0 top-[52px] z-30 bg-slate-800 border border-white/10 rounded-[11px] shadow-lg py-1 max-h-[260px] overflow-y-auto">
            {store.subsidiaries.map(s => (
              <button
                key={s.id}
                onClick={() => { store.setCurrentSubsidiary(s.id); setSwitcherOpen(false); }}
                className={`w-full flex items-center gap-[10px] px-3 py-2 text-left hover:bg-white/[0.06] transition-all ${s.id === store.currentSubsidiaryId ? "bg-white/[0.04]" : ""}`}
              >
                <span className="w-[24px] h-[24px] rounded-md grid place-items-center text-white font-bold text-[10px] flex-none" style={{ background: s.color }}>
                  {s.abbr}
                </span>
                <span className="text-[12.5px] text-slate-200 font-medium">{s.name}</span>
                {s.id === store.currentSubsidiaryId && <span className="ml-auto text-teal-400 text-[11px]">●</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-[10px]">
        {cfg.items.map((item, i) => {
          if ("g" in item) {
            return (
              <div
                key={i}
                className={`text-[10px] uppercase tracking-[0.14em] text-slate-500 pt-[14px] pb-1.5 ${collapsed ? "text-center text-[0px] after:content-['•'] after:text-[11px]" : "px-2.5"}`}
              >
                {!collapsed && item.g}
              </div>
            );
          }
          const navItem = item as { i: string; t: string; c?: string };
          const screen = persona === "admin" ? ADMIN_SCREENS[navItem.t]
                       : persona === "entry" ? ENTRY_SCREENS[navItem.t]
                       : MGMT_SCREENS[navItem.t];
          const isActive = screen !== undefined
            ? (persona === "admin" ? adminScreen === screen : persona === "entry" ? entryScreen === screen : mgmtScreen === screen)
            : false;
          return (
            <a
              key={i}
              href="#"
              onClick={e => {
                e.preventDefault();
                if (persona === "admin" && screen) onAdminNav?.(screen);
                else if (persona === "entry" && screen) onEntryNav?.(screen);
                else if (persona === "mgmt" && screen) onMgmtNav?.(screen);
              }}
              className={`flex items-center gap-3 px-[11px] py-[9px] rounded-[9px] font-medium text-[13.5px] text-slate-300 mb-0.5 transition-all duration-150 relative no-underline
                hover:bg-white/[0.06] hover:text-white
                ${isActive ? "bg-gradient-to-r from-teal-600/20 to-indigo-600/15 text-white" : ""}
                ${collapsed ? "justify-center" : ""}
              `}
            >
              {isActive && (
                <span className="absolute left-[-12px] top-2 bottom-2 w-[3px] rounded-[3px] bg-teal-600" />
              )}
              {ICONS[navItem.i]}
              {!collapsed && <span>{navItem.t}</span>}
              {!collapsed && navItem.c && (
                <span className="ml-auto text-[11px] bg-white/10 text-slate-300 px-[7px] py-[1px] rounded-[7px] font-semibold">
                  {navItem.c}
                </span>
              )}
            </a>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/[0.08]">
        <div className={`flex items-center gap-[10px] p-[7px] rounded-[10px] ${collapsed ? "justify-center" : ""}`}>
          <span className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-teal-600 to-sky-600 text-white grid place-items-center font-bold text-[12px] flex-none">
            {store.currentUser.initials}
          </span>
          {!collapsed && (
            <div>
              <div className="text-[12.5px] text-white font-semibold">{store.currentUser.name}</div>
              <div className="text-[11px] text-slate-400">{cfg.role}</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
