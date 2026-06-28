"use client";

import { useStore, type Role } from "@/lib/store";
import { Toggle } from "../ui";

const PERMISSIONS: { label: string; description: string; roles: Record<Role, boolean> }[] = [
  { label: "View all subsidiaries", description: "See every tenant company in the group", roles: { "Super Administrator": true, "Top Management": true, "Data Entry Specialist": false } },
  { label: "Manage subsidiaries", description: "Create, edit, and delete tenant companies", roles: { "Super Administrator": true, "Top Management": false, "Data Entry Specialist": false } },
  { label: "Manage global categories", description: "Define the document taxonomy for all tenants", roles: { "Super Administrator": true, "Top Management": false, "Data Entry Specialist": false } },
  { label: "Manage users & roles", description: "Invite, edit, and remove platform members", roles: { "Super Administrator": true, "Top Management": false, "Data Entry Specialist": false } },
  { label: "View portfolio overview", description: "Access the executive dashboard and analytics", roles: { "Super Administrator": true, "Top Management": true, "Data Entry Specialist": false } },
  { label: "Export reports", description: "Download CSV/PDF reports across subsidiaries", roles: { "Super Administrator": true, "Top Management": true, "Data Entry Specialist": false } },
  { label: "Upload documents", description: "Add files to assigned projects", roles: { "Super Administrator": true, "Top Management": false, "Data Entry Specialist": true } },
  { label: "Archive documents", description: "Move drafts to the permanent archive", roles: { "Super Administrator": true, "Top Management": false, "Data Entry Specialist": true } },
  { label: "Create projects", description: "Add new projects to a subsidiary", roles: { "Super Administrator": true, "Top Management": false, "Data Entry Specialist": true } },
  { label: "Delete documents", description: "Permanently remove files from the archive", roles: { "Super Administrator": true, "Top Management": false, "Data Entry Specialist": true } },
];

const ROLE_STYLES: Record<string, string> = {
  "Super Administrator": "bg-indigo-soft text-indigo-600",
  "Data Entry Specialist": "bg-teal-soft text-teal-600",
  "Top Management": "bg-violet-soft text-violet-600",
};

export default function PermissionsView() {
  const { users } = useStore();
  const roles: Role[] = ["Super Administrator", "Top Management", "Data Entry Specialist"];
  const roleCounts = roles.map(r => ({ role: r, count: users.filter(u => u.role === r).length }));

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Permissions</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Role-based access control matrix defining what each persona can do across the platform.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6 max-[700px]:grid-cols-1">
        {roleCounts.map(({ role, count }) => (
          <div key={role} className="p-[18px] rounded-[14px] bg-white border border-slate-200 shadow-sm">
            <span className={`inline-block text-[11px] font-bold px-[10px] py-[3px] rounded-[20px] mb-3 ${ROLE_STYLES[role]}`}>{role}</span>
            <div className="text-[26px] font-extrabold text-slate-900 tracking-[-0.5px]">{count}</div>
            <div className="text-[12.5px] text-slate-500 mt-[1px]">users assigned</div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm overflow-hidden">
        <div className="px-[18px] py-[14px] border-b border-slate-100">
          <div className="text-[15px] font-bold text-slate-900">Access Matrix</div>
          <div className="text-[12.5px] text-slate-500 mt-[2px]">Capabilities granted to each role</div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left px-[18px] py-3 text-[11px] uppercase tracking-[0.1em] text-slate-500 font-bold">Capability</th>
                {roles.map(r => (
                  <th key={r} className="text-center px-4 py-3 text-[11px] uppercase tracking-[0.1em] text-slate-500 font-bold whitespace-nowrap">
                    <span className={`inline-block text-[10px] font-bold px-[8px] py-[2px] rounded-[6px] ${ROLE_STYLES[r]}`}>{r.split(" ")[0]}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS.map((perm, i) => (
                <tr key={i} className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors">
                  <td className="px-[18px] py-[13px]">
                    <div className="font-semibold text-slate-800 text-[13px]">{perm.label}</div>
                    <div className="text-[11.5px] text-slate-500 mt-[1px]">{perm.description}</div>
                  </td>
                  {roles.map(r => (
                    <td key={r} className="text-center px-4 py-[13px]">
                      <div className="flex justify-center">
                        <Toggle defaultOn={perm.roles[r]} />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
