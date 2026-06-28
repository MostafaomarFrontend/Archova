"use client";

import { useState } from "react";
import { IconTag, IconPlus, IconGrip } from "../icons";
import { RowMenu, Modal } from "../ui";
import { useStore, type Category } from "@/lib/store";

export default function CategoriesView() {
  const store = useStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", color: "#4F46E5" });
  const [editItem, setEditItem] = useState<Category | null>(null);
  const [editForm, setEditForm] = useState({ name: "", color: "#4F46E5" });

  function handleAdd() {
    if (!form.name.trim()) return;
    store.addCategory(form);
    setForm({ name: "", color: "#4F46E5" });
    setShowForm(false);
  }

  function handleUpdate() {
    if (!editItem || !editForm.name.trim()) return;
    store.updateCategory(editItem.id, editForm);
    setEditItem(null);
  }

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Document Categories</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Define the global taxonomy applied across all subsidiaries. Categories map to SDLC phases and appear on every upload form.
          </p>
        </div>
        <div className="ml-auto">
          <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 hover:-translate-y-px transition-all">
            <IconPlus /> Add category
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px] mb-[18px] animate-fade">
          <div className="text-[15px] font-bold text-slate-900 mb-4">New Category</div>
          <div className="grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Category Name</label>
              <input type="text" placeholder="e.g. Security & Compliance" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Color</label>
              <div className="flex items-center gap-3">
                <input type="color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} className="w-[42px] h-[42px] rounded-[10px] border border-slate-200 cursor-pointer p-[3px] bg-white" />
                <span className="text-[13px] text-slate-500 font-mono">{form.color}</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2.5 mt-4">
            <button onClick={handleAdd} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 transition-all">Add category</button>
            <button onClick={() => setShowForm(false)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px]">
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
                { label: "Edit", onClick: () => { setEditItem(c); setEditForm({ name: c.name, color: c.color }); } },
                { label: "Delete", onClick: () => store.deleteCategory(c.id), danger: true },
              ]} />
            </div>
          ))}
          {store.categories.length === 0 && <div className="py-8 text-center text-[13px] text-slate-400">No categories yet. Add one above.</div>}
        </div>
      </div>

      <Modal
        open={!!editItem}
        onClose={() => setEditItem(null)}
        title="Edit Category"
        footer={
          <>
            <button onClick={() => setEditItem(null)} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
            <button onClick={handleUpdate} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-teal-600 text-white hover:bg-teal-700 transition-all">Save</button>
          </>
        }
      >
        <div className="space-y-3">
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Category Name</label>
            <input type="text" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600" />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Color</label>
            <div className="flex items-center gap-3">
              <input type="color" value={editForm.color} onChange={e => setEditForm({ ...editForm, color: e.target.value })} className="w-[42px] h-[42px] rounded-[10px] border border-slate-200 cursor-pointer p-[3px] bg-white" />
              <span className="text-[13px] text-slate-500 font-mono">{editForm.color}</span>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
