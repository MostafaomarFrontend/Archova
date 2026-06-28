"use client";

type PersonaView = "admin" | "entry" | "mgmt";

interface PersonaBarProps {
  active: PersonaView;
  onChange: (v: PersonaView) => void;
}

export default function PersonaBar({ active, onChange }: PersonaBarProps) {
  const tabs: { id: PersonaView; label: string }[] = [
    { id: "admin", label: "🛡️ Super Admin" },
    { id: "entry", label: "🤝 Data Entry" },
    { id: "mgmt", label: "📊 Top Management" },
  ];

  return (
    <div className="sticky top-0 z-[60] flex items-center gap-[14px] bg-slate-900 text-white px-5 py-[9px] border-b border-black">
      <div className="flex items-center gap-2 font-extrabold text-[13px] tracking-[0.3px] text-white/95">
        <span className="w-[9px] h-[9px] rounded-[3px] bg-gradient-to-br from-teal-600 to-indigo-600" />
        Archova{" "}
        <span className="text-[11px] font-normal uppercase tracking-[0.14em] text-slate-400 ml-1.5">
          UI Concept
        </span>
      </div>

      <div className="flex gap-1.5 bg-white/[0.06] p-1 rounded-[11px]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`text-[12.5px] font-semibold px-3.5 py-[7px] rounded-lg flex items-center gap-2 transition-all duration-150 ${
              active === tab.id
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-300 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="ml-auto text-[11.5px] text-slate-400">
        Multi-tenant Document Archiving System · SDLC-organized
      </div>
    </div>
  );
}
