"use client";

import { useState } from "react";
import { IconClock } from "../icons";
import { FileIcon, PhaseTag, ListCard, RowMenu } from "../ui";
import { useStore } from "@/lib/store";

const PHASE_STYLES: Record<string, string> = {
  Design: "bg-violet-soft text-violet-600",
  Analysis: "bg-sky-soft text-sky-600",
  Testing: "bg-amber-soft text-amber-600",
  Dev: "bg-indigo-soft text-indigo-600",
  Development: "bg-indigo-soft text-indigo-600",
  Deploy: "bg-emerald-soft text-emerald-600",
  Deployment: "bg-emerald-soft text-emerald-600",
  Requirements: "bg-sky-soft text-sky-600",
  Initiation: "bg-indigo-soft text-indigo-600",
};

export default function RecentView() {
  const store = useStore();
  const [filter, setFilter] = useState("");

  const recent = [...store.documents].slice(0, 20);
  const filtered = recent.filter(d =>
    d.name.toLowerCase().includes(filter.toLowerCase()) ||
    store.projectName(d.projectId).toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Recent</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Documents you recently uploaded or accessed, across all projects and folders.
          </p>
        </div>
      </div>

      <ListCard
        icon={<IconClock className="w-[17px] h-[17px] text-sky-600" />}
        title={`${recent.length} recent documents`}
        subtitle="Latest uploads across all your projects"
        filter={filter}
        onFilterChange={setFilter}
      >
        {filtered.map((d) => (
          <div key={d.id} className="flex items-center gap-[14px] px-4 py-[15px] border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors cursor-pointer">
            <FileIcon type={d.type} />
            <div className="min-w-0 flex-1">
              <div className="font-bold text-slate-900 text-[14px] truncate">{d.name}</div>
              <div className="text-[12px] text-slate-500 mt-[2px] truncate">{store.projectName(d.projectId)} · {store.categoryById(d.categoryId)?.name}</div>
            </div>
            <PhaseTag phase={d.phase} cls={PHASE_STYLES[d.phase] ?? "bg-slate-100 text-slate-600"} />
            <span className="text-[11.5px] text-slate-400 whitespace-nowrap">{d.uploaded}</span>
            <RowMenu items={[
              { label: "Download", onClick: () => {
                const blob = new Blob([`Archova — ${d.name}`], { type: "text/plain" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a"); a.href = url; a.download = d.name; a.click();
                URL.revokeObjectURL(url);
              }},
              { label: "Delete", onClick: () => store.deleteDocument(d.id), danger: true },
            ]} />
          </div>
        ))}
        {filtered.length === 0 && <div className="px-4 py-8 text-center text-[13px] text-slate-400">No documents match your filter.</div>}
      </ListCard>
    </div>
  );
}
