"use client";

import { useState } from "react";
import { IconUsers, IconPlus } from "../icons";
import { ListCard, RowMenu, Modal } from "../ui";
import { useStore, AVATAR_GRADIENTS, ROLE_STYLES, type Role, type User } from "@/lib/store";

export default function UsersView() {
  const store = useStore();
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("");
  const [form, setForm] = useState({ name: "", email: "", role: "Data Entry Specialist" as Role, subsidiaryId: store.subsidiaries[0]?.id ?? "" });
  const [editItem, setEditItem] = useState<User | null>(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", role: "Data Entry Specialist" as Role, subsidiaryId: "", status: "active" as "active" | "pending" });

  const filtered = store.users.filter(u =>
    u.name.toLowerCase().includes(filter.toLowerCase()) ||
    u.email.toLowerCase().includes(filter.toLowerCase()) ||
    u.role.toLowerCase().includes(filter.toLowerCase())
  );

  function handleAdd() {
    if (!form.name.trim() || !form.email.trim()) return;
    store.addUser(form);
    setForm({ name: "", email: "", role: "Data Entry Specialist", subsidiaryId: store.subsidiaries[0]?.id ?? "" });
    setShowForm(false);
  }

  function handleUpdate() {
    if (!editItem) return;
    store.updateUser(editItem.id, editForm);
    setEditItem(null);
  }

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Users &amp; Roles</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Manage platform members across all subsidiaries and control which persona each user can access.
          </p>
        </div>
        <div className="ml-auto">
          <button onClick={() => setShowForm(!showForm)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 hover:-translate-y-px transition-all">
            <IconPlus /> Add user
          </button>
        </div>
      </div>

      {showForm && (
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px] mb-[18px] animate-fade">
          <div className="text-[15px] font-bold text-slate-900 mb-4">New User</div>
          <div className="grid grid-cols-2 gap-4 max-[700px]:grid-cols-1">
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Full Name</label>
              <input type="text" placeholder="e.g. Morgan Lee" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Email</label>
              <input type="email" placeholder="e.g. morgan@meridian.io" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" />
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Role</label>
              <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value as Role })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]">
                <option>Super Administrator</option>
                <option>Data Entry Specialist</option>
                <option>Top Management</option>
              </select>
            </div>
            <div>
              <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Subsidiary</label>
              <select value={form.subsidiaryId} onChange={e => setForm({ ...form, subsidiaryId: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]">
                {store.subsidiaries.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2.5 mt-4">
            <button onClick={handleAdd} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 transition-all">Add user</button>
            <button onClick={() => setShowForm(false)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
          </div>
        </div>
      )}

      <ListCard
        icon={<IconUsers className="w-[17px] h-[17px] text-violet-600" />}
        title={`${store.users.length} ${store.users.length === 1 ? "member" : "members"}`}
        subtitle="Platform users across all subsidiaries"
        filter={filter}
        onFilterChange={setFilter}
      >
        {filtered.map((u) => (
          <div key={u.id} className="flex items-center gap-[14px] px-4 py-[15px] border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors">
            <span className={`w-[42px] h-[42px] rounded-[11px] grid place-items-center font-extrabold text-[14px] flex-none text-white bg-gradient-to-br ${AVATAR_GRADIENTS[u.id.charCodeAt(u.id.length - 1) % AVATAR_GRADIENTS.length]}`}>
              {u.initials}
            </span>
            <div className="min-w-0">
              <div className="font-bold text-slate-900 text-[14px]">{u.name}</div>
              <div className="text-[12px] text-slate-500 mt-[2px] truncate">{u.email} · {store.subsidiaryName(u.subsidiaryId)}</div>
            </div>
            <span className={`text-[11px] font-semibold px-[10px] py-[3px] rounded-[20px] whitespace-nowrap ${ROLE_STYLES[u.role] ?? "bg-slate-100 text-slate-600"}`}>{u.role}</span>
            <span className={`text-[11px] font-semibold px-[10px] py-[3px] rounded-[20px] whitespace-nowrap ${u.status === "active" ? "bg-emerald-soft text-emerald-600" : "bg-amber-soft text-amber-600"}`}>{u.status === "active" ? "✓ Active" : "◑ Pending"}</span>
            <RowMenu items={[
              { label: "Edit", onClick: () => { setEditItem(u); setEditForm({ name: u.name, email: u.email, role: u.role, subsidiaryId: u.subsidiaryId, status: u.status }); } },
              { label: "Delete", onClick: () => store.deleteUser(u.id), danger: true },
            ]} />
          </div>
        ))}
        {filtered.length === 0 && <div className="px-4 py-8 text-center text-[13px] text-slate-400">No users match your filter.</div>}
      </ListCard>

      <Modal
        open={!!editItem}
        onClose={() => setEditItem(null)}
        title="Edit User"
        footer={
          <>
            <button onClick={() => setEditItem(null)} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button>
            <button onClick={handleUpdate} className="h-9 px-4 rounded-[9px] font-semibold text-[12.5px] bg-teal-600 text-white hover:bg-teal-700 transition-all">Save</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Full Name</label>
            <input type="text" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600" />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Email</label>
            <input type="email" value={editForm.email} onChange={e => setEditForm({ ...editForm, email: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600" />
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Role</label>
            <select value={editForm.role} onChange={e => setEditForm({ ...editForm, role: e.target.value as Role })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600">
              <option>Super Administrator</option>
              <option>Data Entry Specialist</option>
              <option>Top Management</option>
            </select>
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Subsidiary</label>
            <select value={editForm.subsidiaryId} onChange={e => setEditForm({ ...editForm, subsidiaryId: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600">
              {store.subsidiaries.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Status</label>
            <select value={editForm.status} onChange={e => setEditForm({ ...editForm, status: e.target.value as "active" | "pending" })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600">
              <option value="active">Active</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
