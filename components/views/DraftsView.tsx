"use client";

import { useState } from "react";
import { IconFile, IconArchive, IconMoreHorizontal } from "../icons";
import { FileIcon, ListCard, RowMenu } from "../ui";
import { useStore } from "@/lib/store";

export default function DraftsView() {
  const store = useStore();
  const [filter, setFilter] = useState("");

  const drafts = store.documents.filter(d => d.status === "Draft");
  const filtered = drafts.filter(d =>
    d.name.toLowerCase().includes(filter.toLowerCase()) ||
    (store.categoryById(d.categoryId)?.name ?? "").toLowerCase().includes(filter.toLowerCase()) ||
    store.projectName(d.projectId).toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Drafts</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Documents saved as drafts. Review metadata, then archive to make them searchable across the platform.
          </p>
        </div>
      </div>

      <ListCard
        icon={<IconFile className="w-[17px] h-[17px] text-amber-600" />}
        title={`${drafts.length} ${drafts.length === 1 ? "draft" : "drafts"} pending`}
        subtitle="Awaiting metadata review before archiving"
        filter={filter}
        onFilterChange={setFilter}
      >
        {filtered.map((d) => (
          <div key={d.id} className="flex items-center gap-[14px] px-4 py-[15px] border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors">
            <FileIcon type={d.type} />
            <div className="min-w-0 flex-1">
              <div className="font-bold text-slate-900 text-[14px] truncate">{d.name}</div>
              <div className="text-[12px] text-slate-500 mt-[2px] flex gap-2 flex-wrap">
                <span>{store.categoryById(d.categoryId)?.name}</span>
                <span>·</span>
                <span>{store.projectName(d.projectId)}</span>
                <span>·</span>
                <span>{d.version}</span>
              </div>
            </div>
            <span className="text-[11.5px] text-slate-400 whitespace-nowrap hidden sm:block">{d.uploaded}</span>
            <span className="text-[11px] font-semibold bg-amber-soft text-amber-600 px-[10px] py-[3px] rounded-[20px] whitespace-nowrap">Draft</span>
            <button onClick={() => store.archiveDocument(d.id)} className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[8px] font-semibold text-[12.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 transition-all whitespace-nowrap">
              <IconArchive className="w-[14px] h-[14px]" /> Archive
            </button>
            <RowMenu items={[
              { label: "Archive", onClick: () => store.archiveDocument(d.id) },
              { label: "Delete", onClick: () => store.deleteDocument(d.id), danger: true },
            ]} />
          </div>
        ))}
        {filtered.length === 0 && drafts.length > 0 && <div className="px-4 py-8 text-center text-[13px] text-slate-400">No drafts match your filter.</div>}
        {drafts.length === 0 && (
          <div className="px-4 py-12 text-center">
            <div className="text-[14px] font-semibold text-slate-700 mb-1">No drafts</div>
            <div className="text-[13px] text-slate-400">All documents have been archived. Head to Upload to add more.</div>
          </div>
        )}
      </ListCard>
    </div>
  );
}
