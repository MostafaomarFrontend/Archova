"use client";

import { useState } from "react";
import { IconBuilding, IconPlus } from "../icons";
import { ListCard, RowMenu, Modal } from "../ui";
import { useStore, type Subsidiary } from "@/lib/store";

export default function SubsidiariesView() {
  const store = useStore();
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("");
  const [form, setForm] = useState({ name: "", abbr: "", color: "#4F46E5", status: "active" as "active" | "trial" });
  const [editItem, setEditItem] = useState<Subsidiary | null>(null);
  const [editForm, setEditForm] = useState({ name: "", abbr: "", color: "#4F46E5", status: "active" as "active" | "trial" });

  const filtered = store.subsidiaries.filter(
    s => s.name.toLowerCase().includes(filter.toLowerCase()) || s.abbr.toLowerCase().includes(filter.toLowerCase())
  );

  function handleAdd() {
    if (!form.name.trim() || !form.abbr.trim()) return;
    store.addSubsidiary(form);
    setForm({ name: "", abbr: "", color: "#4F46E5", status: "active" });
    setShowForm(false);
  }

  function handleUpdate() {
    if (!editItem || !editForm.name.trim()) return;
    store.updateSubsidiary(editItem.id, { ...editForm, abbr: editForm.abbr.toUpperCase().slice(0, 3) });
    setEditItem(null);
  }

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Subsidiary Companies</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Manage all tenant companies that share the Meridian Group document taxonomy and governance policies.
          </p>
        </div>
        <div className="ml-auto flex gap-2.5">
          <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 hover:-translate-y-px transition-all">
            <IconPlus /> Add subsidiary
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px] mb-[18px] animate-fade">
          <div className="text-[15px] font-bold text-slate-900 mb-4">New Subsidiary</div>
          <div className="grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Company Name</label>
              <input type="text" placeholder="e.g. Nova Engineering" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Abbreviation (2–3 chars)</label>
              <input type="text" placeholder="e.g. NE" maxLength={3} value={form.abbr} onChange={e => setForm({ ...form, abbr: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Brand Color</label>
              <div className="flex items-center gap-3">
                <input type="color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} className="w-[42px] h-[42px] rounded-[10px] border border-slate-200 cursor-pointer p-[3px] bg-white" />
                <span className="text-[13px] text-slate-500 font-mono">{form.color}</span>
              </div>
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Status</label>
              <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value as "active" | "trial" })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]">
                <option value="active">Active</option>
                <option value="trial">Trial</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2.5 mt-4">
            <button onClick={handleAdd} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 transition-all">Add subsidiary</button>
            <button onClick={() => setShowForm(false)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
          </div>
        </div>
      )}

      <ListCard
        icon={<IconBuilding className="w-[17px] h-[17px] text-indigo-600" />}
        title={`${store.subsidiaries.length} ${store.subsidiaries.length === 1 ? "company" : "companies"}`}
        subtitle="Tenants sharing the Meridian Group taxonomy"
        filter={filter}
        onFilterChange={setFilter}
      >
        {filtered.map((s) => (
          <div key={s.id} className="flex items-center gap-[14px] px-4 py-[15px] border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors">
            <span className="w-[42px] h-[42px] rounded-[11px] grid place-items-center font-extrabold text-[15px] flex-none text-white" style={{ background: s.color }}>{s.abbr}</span>
            <div className="min-w-0">
              <div className="font-bold text-slate-900 text-[14px]">{s.name}</div>
              <div className="text-[12px] text-slate-500 flex gap-3 mt-[2px]">
                <span><strong className="text-slate-700 font-semibold">{store.projectCountForSubsidiary(s.id)}</strong> projects</span>
                <span><strong className="text-slate-700 font-semibold">{store.docCountForSubsidiary(s.id)}</strong> docs</span>
                <span><strong className="text-slate-700 font-semibold">{store.userCountForSubsidiary(s.id)}</strong> users</span>
              </div>
            </div>
            <span className={`text-[11px] font-semibold px-[10px] py-[3px] rounded-[20px] whitespace-nowrap ml-auto ${s.status === "active" ? "bg-emerald-soft text-emerald-600" : "bg-amber-soft text-amber-600"}`}>{s.status === "active" ? "✓ Active" : "◑ Trial"}</span>
            <RowMenu items={[
              { label: "Edit", onClick: () => { setEditItem(s); setEditForm({ name: s.name, abbr: s.abbr, color: s.color, status: s.status }); } },
              { label: "Delete", onClick: () => store.deleteSubsidiary(s.id), danger: true },
            ]} />
          </div>
        ))}
        {filtered.length === 0 && <div className="px-4 py-8 text-center text-[13px] text-slate-400">No subsidiaries match your filter.</div>}
      </ListCard>

      <Modal
        open={!!editItem}
        onClose={() => setEditItem(null)}
        title="Edit Subsidiary"
        footer={
          <>
            <button onClick={() => setEditItem(null)} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
            <button onClick={handleUpdate} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-teal-600 text-white hover:bg-teal-700 transition-all">Save</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Company Name</label>
            <input type="text" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600" />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Abbreviation</label>
            <input type="text" maxLength={3} value={editForm.abbr} onChange={e => setEditForm({ ...editForm, abbr: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600" />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Brand Color</label>
            <div className="flex items-center gap-3">
              <input type="color" value={editForm.color} onChange={e => setEditForm({ ...editForm, color: e.target.value })} className="w-[42px] h-[42px] rounded-[10px] border border-slate-200 cursor-pointer p-[3px] bg-white" />
              <span className="text-[13px] text-slate-500 font-mono">{editForm.color}</span>
            </div>
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Status</label>
            <select value={editForm.status} onChange={e => setEditForm({ ...editForm, status: e.target.value as "active" | "trial" })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600">
              <option value="active">Active</option>
              <option value="trial">Trial</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
