"use client";

import { useState } from "react";
import { IconTag, IconPlus } from "../icons";
import { ListCard, RowMenu } from "../ui";
import { useStore } from "@/lib/store";

export default function TagsView() {
  const store = useStore();
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("");
  const [tagInput, setTagInput] = useState("");

  const filtered = store.tags.filter(t => t.name.includes(filter.toLowerCase()));

  function handleAdd() {
    const name = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (!name || store.tags.some(t => t.name === name)) return;
    store.addTag(name);
    setTagInput("");
    setShowForm(false);
  }

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Tags</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Manage document tags used across the platform. Tags help categorize and surface documents in search.
          </p>
        </div>
        <div className="ml-auto">
          <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 hover:-translate-y-px transition-all">
            <IconPlus /> Add tag
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px] mb-[18px] animate-fade">
          <div className="text-[15px] font-bold text-slate-900 mb-4">New Tag</div>
          <div className="max-w-[340px]">
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Tag Name</label>
            <input type="text" placeholder="e.g. compliance" value={tagInput} onChange={e => setTagInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); handleAdd(); } }} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" />
            <p className="text-[12px] text-slate-400 mt-1.5">Spaces are converted to hyphens.</p>
          </div>
          <div className="flex gap-2.5 mt-4">
            <button onClick={handleAdd} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 transition-all">Add tag</button>
            <button onClick={() => { setShowForm(false); setTagInput(""); }} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px] mb-[18px]">
        <div className="text-[13.5px] font-bold text-slate-700 mb-3">Tag Preview</div>
        <div className="flex flex-wrap gap-[7px]">
          {store.tags.map(t => (
            <span key={t.id} className="inline-flex items-center gap-1.5 bg-indigo-soft text-indigo-600 text-[12px] font-semibold px-[9px] py-1 rounded-[7px]">
              {t.name}
              <span className="text-indigo-400 text-[11px]">{store.docCountForTag(t.name)}</span>
            </span>
          ))}
        </div>
      </div>

      <ListCard
        icon={<IconTag className="w-[17px] h-[17px] text-indigo-600" />}
        title={`${store.tags.length} tags`}
        subtitle="Used across all project documents"
        filter={filter}
        onFilterChange={setFilter}
      >
        {filtered.map((t) => (
          <div key={t.id} className="flex items-center gap-[14px] px-4 py-[14px] border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors">
            <span className="w-[38px] h-[38px] rounded-[9px] bg-indigo-soft grid place-items-center flex-none">
              <IconTag className="w-[16px] h-[16px] text-indigo-600" />
            </span>
            <span className="font-semibold text-slate-800 text-[13.5px] flex-1">{t.name}</span>
            <span className="text-[11.5px] text-slate-400 bg-slate-100 px-2 py-[2px] rounded-[7px] font-semibold">{store.docCountForTag(t.name)} docs</span>
            <RowMenu items={[
              { label: "Delete", onClick: () => store.deleteTag(t.id), danger: true },
            ]} />
          </div>
        ))}
        {filtered.length === 0 && <div className="px-4 py-8 text-center text-[13px] text-slate-400">No tags match your filter.</div>}
      </ListCard>
    </div>
  );
}
