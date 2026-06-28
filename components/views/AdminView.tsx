"use client";

import { useState } from "react";
import { StatCard, Toggle } from "../ui";
import { IconBuilding, IconFile, IconTag, IconSearch, IconGrip, IconPlus, IconMoreHorizontal } from "../icons";
import { useStore } from "@/lib/store";
import { RowMenu, Modal } from "../ui";

export default function AdminView() {
  const store = useStore();
  const [filter, setFilter] = useState("");
  const [showCatForm, setShowCatForm] = useState(false);
  const [catForm, setCatForm] = useState({ name: "", color: "#4F46E5" });
  const [editCat, setEditCat] = useState<string | null>(null);
  const [editCatForm, setEditCatForm] = useState({ name: "", color: "#4F46E5" });

  const stats = [
    { icon: <IconBuilding className="w-[19px] h-[19px]" />, num: String(store.subsidiaries.length), label: "Subsidiary companies", delta: `+${store.subsidiaries.length - 3}`, deltaUp: true, iconBg: "bg-indigo-soft", iconColor: "#4F46E5" },
    { icon: <IconTag className="w-[19px] h-[19px]" />, num: String(store.categories.length), label: "Global categories", iconBg: "bg-teal-soft", iconColor: "#0F766E" },
    { icon: <IconFile className="w-[19px] h-[19px]" />, num: String(store.documents.length), label: "Documents archived", delta: "+18%", deltaUp: true, iconBg: "bg-sky-soft", iconColor: "#0284C7" },
    { icon: <svg className="w-[19px] h-[19px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/></svg>, num: String(store.users.length), label: "Active users", iconBg: "bg-violet-soft", iconColor: "#7C3AED" },
  ];

  const filteredSubs = store.subsidiaries.filter(s =>
    s.name.toLowerCase().includes(filter.toLowerCase()) || s.abbr.toLowerCase().includes(filter.toLowerCase())
  );

  function handleAddCategory() {
    if (!catForm.name.trim()) return;
    store.addCategory(catForm);
    setCatForm({ name: "", color: "#4F46E5" });
    setShowCatForm(false);
  }

  function handleUpdateCategory() {
    if (!editCatForm.name.trim() || !editCat) return;
    store.updateCategory(editCat, editCatForm);
    setEditCat(null);
  }

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Platform Configuration</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Manage subsidiary companies and define the global document taxonomy used across every tenant in the Meridian Group.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6 max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
        {stats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-[1.55fr_1fr] gap-[22px] items-start max-[1100px]:grid-cols-1">

        {/* Subsidiaries */}
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm">
          <div className="px-[18px] pt-[18px] pb-[14px] flex items-center gap-2.5 border-b border-slate-100">
            <div>
              <div className="text-[15px] font-bold text-slate-900 flex items-center gap-[9px]">
                <IconBuilding className="w-[17px] h-[17px] text-indigo-600" />
                Subsidiary Companies
              </div>
              <div className="text-[12.5px] text-slate-500 mt-[2px]">Tenants sharing the Meridian Group taxonomy</div>
            </div>
            <div className="ml-auto relative max-w-[200px]">
              <IconSearch className="absolute left-[13px] top-[10px] w-[18px] h-[18px] text-slate-400" />
              <input
                type="text"
                placeholder="Filter…"
                value={filter}
                onChange={e => setFilter(e.target.value)}
                className="h-9 w-full rounded-[10px] border border-slate-200 bg-white pl-10 pr-3 text-[12.5px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]"
              />
            </div>
          </div>
          <div>
            {filteredSubs.map((s) => (
              <div key={s.id} className="flex items-center gap-[14px] px-4 py-[15px] border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors">
                <span className="w-[42px] h-[42px] rounded-[11px] grid place-items-center font-extrabold text-[15px] flex-none text-white" style={{ background: s.color }}>
                  {s.abbr}
                </span>
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 text-[14px]">{s.name}</div>
                  <div className="text-[12px] text-slate-500 flex gap-3 mt-[2px]">
                    <span><strong className="text-slate-700 font-semibold">{store.projectCountForSubsidiary(s.id)}</strong> projects</span>
                    <span><strong className="text-slate-700 font-semibold">{store.docCountForSubsidiary(s.id)}</strong> docs</span>
                    <span><strong className="text-slate-700 font-semibold">{store.userCountForSubsidiary(s.id)}</strong> users</span>
                  </div>
                </div>
                <span className={`text-[11px] font-semibold px-[10px] py-[3px] rounded-[20px] whitespace-nowrap ml-auto ${s.status === "active" ? "bg-emerald-soft text-emerald-600" : "bg-amber-soft text-amber-600"}`}>
                  {s.status === "active" ? "✓ Active" : "◑ Trial"}
                </span>
                <RowMenu items={[
                  { label: "Edit", onClick: () => {} },
                  { label: "Delete", onClick: () => store.deleteSubsidiary(s.id), danger: true },
                ]} />
              </div>
            ))}
            {filteredSubs.length === 0 && (
              <div className="px-4 py-8 text-center text-[13px] text-slate-400">No subsidiaries match your filter.</div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div>
          {/* Categories */}
          <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px] mb-[18px]">
            <div className="text-[15px] font-bold text-slate-900 flex items-center gap-[9px] mb-[3px]">
              <IconTag className="w-[17px] h-[17px] text-teal-600" />
              Global Document Categories
            </div>
            <div className="text-[12.5px] text-slate-500 mb-4">Mapped to SDLC phases · drag to reorder · applied to all tenants</div>
            <div className="space-y-[9px]">
              {store.categories.map((c) => (
                <div key={c.id} className="flex items-center gap-[10px] px-[13px] py-[11px] border border-slate-200 rounded-[11px] hover:border-slate-300 hover:shadow-sm bg-white transition-all">
                  <span className="text-slate-300 cursor-grab"><IconGrip /></span>
                  <span className="w-3 h-3 rounded-[4px] flex-none" style={{ background: c.color }} />
                  <span className="font-semibold text-slate-800 text-[13.5px]">{c.name}</span>
                  <span className="ml-auto text-[11.5px] text-slate-400 bg-slate-100 px-2 py-[2px] rounded-[7px] font-semibold">{store.docCountForCategory(c.id)}</span>
                  <RowMenu items={[
                    { label: "Edit", onClick: () => { setEditCat(c.id); setEditCatForm({ name: c.name, color: c.color }); } },
                    { label: "Delete", onClick: () => store.deleteCategory(c.id), danger: true },
                  ]} />
                </div>
              ))}
            </div>
            <button onClick={() => setShowCatForm(!showCatForm)} className="mt-[9px] flex items-center gap-[10px] px-[13px] py-[11px] border-[1.5px] border-dashed border-slate-300 rounded-[11px] text-slate-500 font-semibold text-[13px] w-full justify-center hover:border-indigo-600 hover:text-indigo-600 hover:bg-indigo-soft transition-all">
              <IconPlus className="w-4 h-4" /> Add category
            </button>

            {showCatForm && (
              <div className="mt-3 p-[14px] border border-slate-200 rounded-[11px] bg-slate-50 animate-fade">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Name</label>
                    <input type="text" placeholder="e.g. Security & Compliance" value={catForm.name} onChange={e => setCatForm({ ...catForm, name: e.target.value })} className="w-full h-[38px] border border-slate-200 rounded-[9px] px-3 text-[13px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-700 mb-1.5">Color</label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={catForm.color} onChange={e => setCatForm({ ...catForm, color: e.target.value })} className="w-[38px] h-[38px] rounded-[9px] border border-slate-200 cursor-pointer p-[3px] bg-white" />
                      <span className="text-[12px] text-slate-500 font-mono">{catForm.color}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <button onClick={handleAddCategory} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-teal-600 text-white hover:bg-teal-700 transition-all">Add</button>
                  <button onClick={() => setShowCatForm(false)} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
                </div>
              </div>
            )}
          </div>

          {/* Policies */}
          {/* <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px]">
            <div className="text-[15px] font-bold text-slate-900 mb-[3px]">Global Policies</div>
            <div className="text-[12.5px] text-slate-500 mb-4">Defaults inherited by every subsidiary</div>
            {[
              { t: "Enforce document versioning", d: "Auto-increment version on re-upload", on: true },
              { t: "Require metadata before archive", d: "Category, Year & Version are mandatory", on: true },
              { t: "Allow cross-subsidiary search", d: "Top Management can query all tenants", on: true },
              { t: "Auto-delete expired drafts", d: "Purge unsubmitted uploads after 30 days", on: false },
            ].map((row) => (
              <div key={row.t} className="flex items-center gap-3 py-[13px] border-b border-slate-100 last:border-b-0">
                <div>
                  <div className="font-semibold text-slate-800 text-[13.5px]">{row.t}</div>
                  <div className="text-[12px] text-slate-500 mt-[1px]">{row.d}</div>
                </div>
                <div className="ml-auto">
                  <Toggle defaultOn={row.on} />
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </div>

      {/* Edit category modal */}
      <Modal
        open={!!editCat}
        onClose={() => setEditCat(null)}
        title="Edit Category"
        footer={
          <>
            <button onClick={() => setEditCat(null)} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
            <button onClick={handleUpdateCategory} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-teal-600 text-white hover:bg-teal-700 transition-all">Save</button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Category Name</label>
            <input type="text" value={editCatForm.name} onChange={e => setEditCatForm({ ...editCatForm, name: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600" />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Color</label>
            <div className="flex items-center gap-3">
              <input type="color" value={editCatForm.color} onChange={e => setEditCatForm({ ...editCatForm, color: e.target.value })} className="w-[42px] h-[42px] rounded-[10px] border border-slate-200 cursor-pointer p-[3px] bg-white" />
              <span className="text-[13px] text-slate-500 font-mono">{editCatForm.color}</span>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
