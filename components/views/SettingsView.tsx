"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { Toggle, InfoNote } from "../ui";

export default function SettingsView() {
  const { subsidiaries, categories, users, documents } = useStore();
  const [settings, setSettings] = useState({
    enforceVersioning: true,
    requireMetadata: true,
    crossSubsidiarySearch: true,
    autoDeleteDrafts: false,
    emailNotifications: true,
    auditLog: true,
  });

  const rows: { key: keyof typeof settings; title: string; desc: string }[] = [
    { key: "enforceVersioning", title: "Enforce document versioning", desc: "Auto-increment version on re-upload" },
    { key: "requireMetadata", title: "Require metadata before archive", desc: "Category, Year & Version are mandatory" },
    { key: "crossSubsidiarySearch", title: "Allow cross-subsidiary search", desc: "Top Management can query all tenants" },
    { key: "autoDeleteDrafts", title: "Auto-delete expired drafts", desc: "Purge unsubmitted uploads after 30 days" },
    { key: "emailNotifications", title: "Email notifications", desc: "Send alerts on document status changes" },
    { key: "auditLog", title: "Audit logging", desc: "Track all user actions for compliance" },
  ];

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Settings</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Platform-wide defaults inherited by every subsidiary. Changes apply immediately to all tenants.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6 max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
        {[
          { num: String(subsidiaries.length), label: "Subsidiaries" },
          { num: String(categories.length), label: "Categories" },
          { num: String(users.length), label: "Users" },
          { num: String(documents.length), label: "Documents" },
        ].map((s, i) => (
          <div key={i} className="p-[18px] rounded-[14px] bg-white border border-slate-200 shadow-sm">
            <div className="text-[26px] font-extrabold text-slate-900 tracking-[-0.5px]">{s.num}</div>
            <div className="text-[12.5px] text-slate-500 mt-[1px]">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px]">
        <div className="text-[15px] font-bold text-slate-900 mb-4">Global Policies</div>
        <div>
          {rows.map((row) => (
            <div key={row.key} className="flex items-center gap-3 py-[13px] border-b border-slate-100 last:border-b-0">
              <div>
                <div className="font-semibold text-slate-800 text-[13.5px]">{row.title}</div>
                <div className="text-[12px] text-slate-500 mt-[1px]">{row.desc}</div>
              </div>
              <div className="ml-auto">
                <Toggle
                  defaultOn={settings[row.key]}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <InfoNote>
        <strong>Single source of truth.</strong> Categories defined here flow down to every subsidiary's upload form and become filter facets in the Top Management search. Changing a policy updates it everywhere instantly.
      </InfoNote>
    </div>
  );
}
