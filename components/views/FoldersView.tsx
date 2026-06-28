"use client";

import { useState } from "react";
import { IconFolder, IconNewFolder, IconPlus } from "../icons";
import { PhaseTag, ListCard, RowMenu, Modal } from "../ui";
import { useStore, type Project } from "@/lib/store";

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

export default function FoldersView() {
  const store = useStore();
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("");
  const [form, setForm] = useState({ title: "", subsidiaryId: store.subsidiaries[0]?.id ?? "", phase: "Design", sub: "" });
  const [editItem, setEditItem] = useState<Project | null>(null);
  const [editForm, setEditForm] = useState({ title: "", phase: "Design", sub: "" });

  const filtered = store.projects.filter(p =>
    p.title.toLowerCase().includes(filter.toLowerCase()) ||
    store.subsidiaryName(p.subsidiaryId).toLowerCase().includes(filter.toLowerCase())
  );

  function handleAdd() {
    if (!form.title.trim()) return;
    store.addProject(form);
    setForm({ title: "", subsidiaryId: store.subsidiaries[0]?.id ?? "", phase: "Design", sub: "" });
    setShowForm(false);
  }

  function handleUpdate() {
    if (!editItem || !editForm.title.trim()) return;
    store.updateProject(editItem.id, { title: editForm.title, phase: editForm.phase === "Development" ? "Dev" : editForm.phase, sub: editForm.sub });
    setEditItem(null);
  }

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Folders</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Browse and manage project folders. Each folder maps to an SDLC phase and organizes related documents.
          </p>
        </div>
        <div className="ml-auto">
          <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 hover:-translate-y-px transition-all">
            <IconNewFolder /> New folder
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px] mb-[18px] animate-fade">
          <div className="text-[15px] font-bold text-slate-900 mb-4">New Folder</div>
          <div className="grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Folder Name</label>
              <input type="text" placeholder="e.g. Security Module" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Subsidiary</label>
              <select value={form.subsidiaryId} onChange={e => setForm({ ...form, subsidiaryId: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]">
                {store.subsidiaries.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">SDLC Phase</label>
              <select value={form.phase} onChange={e => setForm({ ...form, phase: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]">
                <option>Analysis</option><option>Design</option><option>Development</option>
                <option>Testing</option><option>Deployment</option>
              </select>
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Description</label>
              <input type="text" placeholder="e.g. Security hardening module" value={form.sub} onChange={e => setForm({ ...form, sub: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" />
            </div>
          </div>
          <div className="flex gap-2.5 mt-4">
            <button onClick={handleAdd} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 transition-all"><IconPlus className="w-[15px] h-[15px]" /> Create folder</button>
            <button onClick={() => setShowForm(false)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
          </div>
        </div>
      )}

      <ListCard
        icon={<IconFolder className="w-[17px] h-[17px] text-indigo-600" />}
        title={`${store.projects.length} folders`}
        subtitle="Organized by project and SDLC phase"
        filter={filter}
        onFilterChange={setFilter}
      >
        {filtered.map((p) => (
          <div key={p.id} className="flex items-center gap-[14px] px-4 py-[15px] border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors cursor-pointer">
            <span className="w-[42px] h-[42px] rounded-[11px] grid place-items-center flex-none" style={{ background: p.color }}>
              <IconFolder className="w-5 h-5 text-white" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-bold text-slate-900 text-[14px]">{p.title}</div>
              <div className="text-[12px] text-slate-500 mt-[2px]">{store.subsidiaryName(p.subsidiaryId)} · {p.updated}</div>
            </div>
            <PhaseTag phase={p.phase} cls={PHASE_STYLES[p.phase] ?? "bg-slate-100 text-slate-600"} />
            <span className="text-[11px] font-semibold bg-slate-100 text-slate-500 px-[7px] py-[2px] rounded-[7px] whitespace-nowrap">{store.docsForProject(p.id).length} files</span>
            <RowMenu items={[
              { label: "Edit", onClick: () => { setEditItem(p); setEditForm({ title: p.title, phase: p.phase === "Dev" ? "Development" : p.phase, sub: p.sub }); } },
              { label: "Delete", onClick: () => store.deleteProject(p.id), danger: true },
            ]} />
          </div>
        ))}
        {filtered.length === 0 && <div className="px-4 py-8 text-center text-[13px] text-slate-400">No folders match your filter.</div>}
      </ListCard>

      <Modal
        open={!!editItem}
        onClose={() => setEditItem(null)}
        title="Edit Folder"
        footer={
          <>
            <button onClick={() => setEditItem(null)} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
            <button onClick={handleUpdate} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-teal-600 text-white hover:bg-teal-700 transition-all">Save</button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Folder Name</label>
            <input type="text" value={editForm.title} onChange={e => setEditForm({ ...editForm, title: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600" />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">SDLC Phase</label>
            <select value={editForm.phase} onChange={e => setEditForm({ ...editForm, phase: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600">
              <option>Analysis</option><option>Design</option><option>Development</option>
              <option>Testing</option><option>Deployment</option>
            </select>
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Description</label>
            <input type="text" value={editForm.sub} onChange={e => setEditForm({ ...editForm, sub: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
