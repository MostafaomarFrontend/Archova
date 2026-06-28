"use client";

import { useState, useEffect } from "react";
import { IconDownload, IconBarChart, IconKanban, IconSquares, IconTimeline, IconTree, IconSearch, IconFile, IconFolder } from "../icons";
import { PhaseTag, PHASE_STYLES, StatCard, InfoNote, FileIcon, Modal } from "../ui";
import { useStore, type Project, type Document } from "@/lib/store";

type SubView = "kanban" | "grid" | "timeline" | "tree";

const SUBSIDIARY_STYLES: Record<string, string> = {
  s1: "bg-indigo-soft text-indigo-600",
  s2: "bg-teal-soft text-teal-700",
  s3: "bg-sky-soft text-sky-600",
  s4: "bg-violet-soft text-violet-600",
  s5: "bg-amber-soft text-amber-600",
};

const PHASE_BAR_COLORS: Record<string, string> = {
  Analysis: "bg-sky-600", Design: "bg-violet-600", Dev: "bg-indigo-600", Development: "bg-indigo-600",
  Testing: "bg-amber-600", Deploy: "bg-emerald-600", Deployment: "bg-emerald-600", Requirements: "bg-sky-600",
};

const PHASE_COLUMNS = [
  { color: "#0284C7", title: "Analysis", aliases: ["Analysis"] },
  { color: "#7C3AED", title: "Design", aliases: ["Design"] },
  { color: "#4F46E5", title: "Development", aliases: ["Dev", "Development"] },
  { color: "#D97706", title: "Testing", aliases: ["Testing"] },
  { color: "#059669", title: "Deployment", aliases: ["Deploy", "Deployment"] },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const PHASE_TIMELINE_BAR: Record<string, { left: string; width: string; color: string }> = {
  Analysis: { left: "2%", width: "28%", color: "bg-sky-600" },
  Design: { left: "28%", width: "30%", color: "bg-violet-600" },
  Dev: { left: "30%", width: "44%", color: "bg-indigo-600" },
  Development: { left: "30%", width: "44%", color: "bg-indigo-600" },
  Testing: { left: "44%", width: "38%", color: "bg-amber-600" },
  Deploy: { left: "50%", width: "40%", color: "bg-emerald-600" },
  Deployment: { left: "50%", width: "40%", color: "bg-emerald-600" },
  Requirements: { left: "2%", width: "28%", color: "bg-sky-600" },
};

function KanbanView({ projects, onOpen }: { projects: Project[]; onOpen: (p: Project) => void }) {
  const store = useStore();
  return (
    <div className="grid grid-cols-[repeat(5,minmax(230px,1fr))] gap-4 overflow-x-auto pb-2">
      {PHASE_COLUMNS.map((col) => {
        const cards = projects.filter(p => col.aliases.includes(p.phase));
        return (
          <div key={col.title} className="bg-slate-100 rounded-[14px] p-3 min-w-[230px]">
            <div className="flex items-center gap-2 mb-3 px-1 py-[2px]">
              <span className="w-[9px] h-[9px] rounded-[3px]" style={{ background: col.color }} />
              <span className="font-bold text-[13px] text-slate-800">{col.title}</span>
              <span className="ml-auto text-[11.5px] font-bold text-slate-500 bg-white border border-slate-200 rounded-[7px] px-2 py-[1px]">{cards.length}</span>
            </div>
            {cards.map((card) => {
              const sub = store.subsidiaryById(card.subsidiaryId);
              const docCount = store.docsForProject(card.id).length;
              return (
                <div key={card.id} onClick={() => onOpen(card)} className="bg-white border border-slate-200 rounded-[11px] p-[13px] mb-2.5 shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-0.5 hover:border-slate-300 transition-all">
                  <div className="flex items-center gap-2 mb-[9px]">
                    <span className={`text-[11px] font-bold px-2 py-[2px] rounded-[6px] ${SUBSIDIARY_STYLES[card.subsidiaryId] ?? "bg-slate-100 text-slate-600"}`}>{sub?.name}</span>
                    <PhaseTag phase={card.phase} cls={PHASE_STYLES[card.phase] || ""} />
                  </div>
                  <div className="font-bold text-[13.5px] text-slate-900 leading-[1.3]">{card.title}</div>
                  <div className="text-[11.5px] text-slate-500 mt-[3px]">{card.sub}</div>
                  <div className="h-[5px] rounded-[5px] bg-slate-200 my-[11px] mb-2 overflow-hidden">
                    <div className={`h-full rounded-[5px] ${PHASE_BAR_COLORS[card.phase] ?? "bg-slate-600"}`} style={{ width: `${card.pct}%` }} />
                  </div>
                  <div className="flex items-center gap-2 text-[11.5px] text-slate-500">
                    <span className="flex items-center gap-[5px]">
                      <IconFile className="w-[13px] h-[13px]" />{docCount}
                    </span>
                    <span className="ml-auto flex">
                      <span className="w-[22px] h-[22px] rounded-full border-2 border-white grid place-items-center text-[9px] font-bold text-white" style={{ background: card.ownerColor }}>
                        {card.ownerInitials}
                      </span>
                    </span>
                  </div>
                </div>
              );
            })}
            {cards.length === 0 && <div className="text-[11.5px] text-slate-400 text-center py-3">No projects</div>}
          </div>
        );
      })}
    </div>
  );
}

function GridView({ projects, onOpen }: { projects: Project[]; onOpen: (p: Project) => void }) {
  const store = useStore();
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-4">
      {projects.map((p) => {
        const sub = store.subsidiaryById(p.subsidiaryId);
        const docCount = store.docsForProject(p.id).length;
        return (
          <div key={p.id} onClick={() => onOpen(p)} className="bg-white border border-slate-200 rounded-[14px] overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-[3px] transition-all cursor-pointer">
            <div className="p-[15px_16px_13px] flex items-start gap-[11px] border-b border-slate-100">
              <span className="w-10 h-10 rounded-[11px] grid place-items-center flex-none" style={{ background: p.color }}>
                <IconFolder className="w-5 h-5 text-white" />
              </span>
              <div>
                <div className="font-bold text-[14px] text-slate-900">{p.title}</div>
                <div className="text-[11.5px] text-slate-500 mt-[2px]">{sub?.name}</div>
              </div>
            </div>
            <div className="p-[14px_16px]">
              {[["Phase", <PhaseTag key="p" phase={p.phase} cls={PHASE_STYLES[p.phase] || ""} />], ["Documents", <b key="d" className="text-slate-800 font-semibold">{docCount}</b>], ["Sub-projects", <b key="s" className="text-slate-800 font-semibold">{p.subs}</b>], ["Year", <b key="y" className="text-slate-800 font-semibold">{p.year}</b>]].map(([k, v]) => (
                <div key={String(k)} className="flex justify-between text-[12px] text-slate-500 mb-[9px]">
                  <span>{k}</span>{v}
                </div>
              ))}
            </div>
            <div className="p-[11px_16px] bg-slate-50 border-t border-slate-100 flex items-center gap-2 text-[11.5px] text-slate-500">
              <svg className="w-[13px] h-[13px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              Updated {p.updated}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TimelineView({ projects }: { projects: Project[] }) {
  const store = useStore();
  const rows = projects.map(p => {
    const sub = store.subsidiaryById(p.subsidiaryId);
    const bar = PHASE_TIMELINE_BAR[p.phase] ?? PHASE_TIMELINE_BAR.Analysis;
    return { name: p.title, co: sub?.name ?? "—", bars: [bar], milestone: `${p.pct}%` };
  });

  return (
    <div>
      <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm overflow-hidden">
        <div className="grid grid-cols-[230px_1fr] border-b border-slate-200">
          <div className="px-[18px] py-[13px] text-[11px] uppercase tracking-[0.1em] text-slate-500 font-bold">Project</div>
          <div className="grid grid-cols-6">
            {MONTHS.map((m) => (
              <span key={m} className="py-[13px] text-center text-[11.5px] font-semibold text-slate-500 border-l border-slate-100">{m}</span>
            ))}
          </div>
        </div>
        {rows.map((row, i) => (
          <div key={i} className="grid grid-cols-[230px_1fr] border-b border-slate-100 last:border-b-0 items-center">
            <div className="px-[18px] py-[14px]">
              <div className="font-bold text-[13px] text-slate-900">{row.name}</div>
              <div className="text-[11px] text-slate-500 mt-[2px]">{row.co}</div>
            </div>
            <div className="relative h-[62px] border-l border-slate-100">
              <div className="absolute inset-0 grid grid-cols-6">
                {MONTHS.map((m) => <span key={m} className="border-l border-slate-100" />)}
              </div>
              {row.bars.map((bar, j) => (
                <div
                  key={j}
                  className={`absolute flex items-center px-[9px] text-[10.5px] font-bold text-white whitespace-nowrap overflow-hidden rounded-[7px] shadow-sm ${bar.color} h-[22px] top-[11px]`}
                  style={{ left: bar.left, width: bar.width }}
                >
                  {projects[i].phase}
                </div>
              ))}
              {row.milestone && (
                <div className="absolute top-[18px] w-[14px] h-[14px] bg-amber-600 rotate-45 border-2 border-white shadow-sm" style={{ left: row.milestone }} />
              )}
            </div>
          </div>
        ))}
        {rows.length === 0 && <div className="px-4 py-8 text-center text-[13px] text-slate-400">No projects to display.</div>}
      </div>
      <div className="flex gap-4 flex-wrap mt-4 p-[14px_16px] bg-white border border-slate-200 rounded-[12px]">
        {[
          { color: "bg-sky-600", label: "Analysis" },
          { color: "bg-violet-600", label: "Design" },
          { color: "bg-indigo-600", label: "Development" },
          { color: "bg-amber-600", label: "Testing" },
          { color: "bg-emerald-600", label: "Deployment" },
          { color: "bg-amber-600", label: "Milestone", rotate: true },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-[7px] text-[12px] text-slate-600 font-medium">
            <span className={`w-[13px] h-[13px] rounded-[4px] ${l.color} ${l.rotate ? "rotate-45 rounded-none" : ""}`} />
            {l.label}
          </div>
        ))}
      </div>
    </div>
  );
}

type TreeNode = {
  type: "company" | "project" | "file";
  label: string;
  badge?: string;
  badgeCls?: string;
  count?: string;
  color?: string;
  fileType?: string;
  meta?: { year: string; version: string };
  children?: TreeNode[];
};

function TreeNodeItem({ node, depth = 0, forceOpen }: { node: TreeNode; depth?: number; forceOpen?: boolean }) {
  const [open, setOpen] = useState(depth < 2);
  useEffect(() => { if (forceOpen !== undefined) setOpen(forceOpen); }, [forceOpen]);

  if (node.type === "file") {
    return (
      <div className="flex items-center gap-[10px] px-[12px] py-[7px] rounded-lg cursor-pointer text-slate-600 hover:bg-slate-50 hover:text-slate-900">
        <FileIcon type={node.fileType || ""} size="sm" />
        <span className="font-medium text-[13.5px]">{node.label}</span>
        {node.meta && (
          <span className="ml-auto text-[11px] text-slate-400 flex gap-3">
            <span>{node.meta.year}</span><span>{node.meta.version}</span>
          </span>
        )}
      </div>
    );
  }

  const isCompany = node.type === "company";
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div>
      <div
        className="flex items-center gap-[10px] px-[12px] py-[9px] rounded-[9px] cursor-pointer hover:bg-slate-50 relative"
        onClick={() => hasChildren && setOpen(!open)}
      >
        <span className={`w-4 h-4 flex-none grid place-items-center text-slate-400 transition-transform ${!open && hasChildren ? "-rotate-90" : ""}`}>
          {hasChildren && (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          )}
          {!hasChildren && <span className="w-4" />}
        </span>
        {isCompany ? (
          <svg className="w-[18px] h-[18px] flex-none" viewBox="0 0 24 24" fill="none" stroke={node.color || "#4F46E5"} strokeWidth="2">
            <path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/>
          </svg>
        ) : (
          <svg className="w-[18px] h-[18px] flex-none" viewBox="0 0 24 24" fill="none" stroke={depth > 0 ? "#94A3B8" : "#64748B"} strokeWidth="2">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
          </svg>
        )}
        <span className={`font-semibold text-slate-800 ${isCompany ? "text-[14.5px] font-bold text-slate-900" : "text-[13.5px]"}`}>
          {node.label}
        </span>
        <div className="ml-auto flex items-center gap-[10px] text-[11.5px] text-slate-400">
          {node.badge && (
            <span className={`text-[10px] font-bold px-[7px] py-[2px] rounded-[6px] ${node.badgeCls}`}>{node.badge}</span>
          )}
          {node.count && (
            <span className="bg-slate-100 text-slate-500 font-semibold px-2 py-[1px] rounded-[7px] text-[11.5px]">{node.count}</span>
          )}
        </div>
      </div>
      {open && node.children && (
        <div className="ml-[17px] border-l-[1.5px] border-[#E9EEF4] pl-2">
          {node.children.map((child, i) => (
            <TreeNodeItem key={i} node={child} depth={depth + 1} forceOpen={forceOpen} />
          ))}
        </div>
      )}
    </div>
  );
}

function TreeViewComponent({ projects }: { projects: Project[] }) {
  const store = useStore();
  const [allExpanded, setAllExpanded] = useState(false);
  const [key, setKey] = useState(0);

  const byCompany: Record<string, Project[]> = {};
  projects.forEach(p => { (byCompany[p.subsidiaryId] ||= []).push(p); });

  const treeData: TreeNode[] = Object.entries(byCompany).map(([subId, ps]) => {
    const sub = store.subsidiaryById(subId);
    return {
      type: "company", label: sub?.name ?? "Unknown", color: sub?.color ?? "#4F46E5",
      badge: `${ps.length} projects`, badgeCls: SUBSIDIARY_STYLES[subId] ?? "bg-slate-100 text-slate-600",
      count: `${ps.reduce((n, p) => n + store.docsForProject(p.id).length, 0)} docs`,
      children: ps.map(p => ({
        type: "project", label: p.title, badge: p.phase, badgeCls: PHASE_STYLES[p.phase] || "",
        count: `${store.docsForProject(p.id).length} docs`,
        children: store.docsForProject(p.id).map((d: Document) => ({
          type: "file", label: d.name, fileType: d.type, meta: { year: d.year, version: d.version },
        })),
      })),
    };
  });

  return (
    <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm overflow-hidden">
      <div className="flex items-center gap-2.5 px-[18px] py-[13px] border-b border-slate-100 bg-slate-50">
        <span className="text-[12px] font-bold uppercase tracking-[0.09em] text-slate-500">
          Company › Project › Documents
        </span>
        <div className="ml-auto flex gap-1.5">
          {[["Expand all", true], ["Collapse all", false]].map(([label, exp]) => (
            <button
              key={String(label)}
              onClick={() => { setAllExpanded(exp as boolean); setKey(k => k + 1); }}
              className="text-[12px] font-semibold text-slate-600 border border-slate-200 bg-white rounded-lg px-[11px] py-[5px] hover:border-slate-300 hover:bg-slate-50 transition-all"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="px-2 py-[10px] pb-[14px]" key={key}>
        {treeData.map((node, i) => (
          <TreeNodeItem key={i} node={node} depth={0} forceOpen={allExpanded} />
        ))}
        {treeData.length === 0 && <div className="px-4 py-8 text-center text-[13px] text-slate-400">No projects to display.</div>}
      </div>
    </div>
  );
}

function ProjectDetailModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const store = useStore();
  if (!project) return null;
  const sub = store.subsidiaryById(project.subsidiaryId);
  const docs = store.docsForProject(project.id);
  const subProjects = store.subProjectsForProject(project.id);

  return (
    <Modal
      open={!!project}
      onClose={onClose}
      title={project.title}
      maxWidth={620}
      footer={<button onClick={onClose} className="inline-flex items-center h-9 px-4 rounded-[10px] font-semibold text-[13px] bg-slate-900 text-white hover:bg-slate-800 transition-all">Close</button>}
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-[11px] grid place-items-center flex-none" style={{ background: project.color }}>
            <IconFolder className="w-5 h-5 text-white" />
          </span>
          <div>
            <div className="text-[14px] font-bold text-slate-900">{project.title}</div>
            <div className="text-[12px] text-slate-500">{sub?.name} · {project.sub}</div>
          </div>
          <div className="ml-auto">
            <PhaseTag phase={project.phase} cls={PHASE_STYLES[project.phase] || ""} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            ["Progress", `${project.pct}%`],
            ["Documents", String(docs.length)],
            ["Sub-projects", String(subProjects.length)],
          ].map(([k, v]) => (
            <div key={String(k)} className="bg-slate-50 rounded-[10px] p-3 text-center">
              <div className="text-[20px] font-extrabold text-slate-900">{v}</div>
              <div className="text-[11px] text-slate-500 mt-[1px]">{k}</div>
            </div>
          ))}
        </div>

        {subProjects.length > 0 && (
          <div>
            <div className="text-[12.5px] font-bold text-slate-600 uppercase tracking-[0.08em] mb-2">Sub-projects</div>
            <div className="space-y-1.5">
              {subProjects.map(sp => (
                <div key={sp.id} className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-[9px]">
                  <IconFolder className="w-[15px] h-[15px] text-slate-400" />
                  <span className="text-[13px] font-semibold text-slate-700">{sp.name}</span>
                  <span className="ml-auto text-[11px] text-slate-400">{store.docsForSubProject(sp.id).length} docs</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="text-[12.5px] font-bold text-slate-600 uppercase tracking-[0.08em] mb-2">Documents · {docs.length}</div>
          {docs.length === 0 ? (
            <div className="text-[13px] text-slate-400 py-4 text-center">No documents uploaded yet.</div>
          ) : (
            <div className="space-y-1.5 max-h-[220px] overflow-y-auto">
              {docs.map(d => {
                const cat = store.categoryById(d.categoryId);
                return (
                  <div key={d.id} className="flex items-center gap-2.5 px-3 py-2 border border-slate-200 rounded-[9px]">
                    <FileIcon type={d.type} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-semibold text-slate-800 truncate">{d.name}</div>
                      <div className="text-[11px] text-slate-500">{cat?.name} · {d.version} · {d.uploaded}</div>
                    </div>
                    <span className={`text-[10px] font-semibold px-[8px] py-[2px] rounded-[15px] whitespace-nowrap ${
                      d.status === "Archived" ? "bg-emerald-soft text-emerald-600" :
                      d.status === "Approved" ? "bg-sky-soft text-sky-600" :
                      d.status === "In Review" ? "bg-amber-soft text-amber-600" :
                      "bg-slate-100 text-slate-600"
                    }`}>{d.status}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default function ManagementView({ forceView }: { forceView?: SubView }) {
  const store = useStore();
  const [subView, setSubView] = useState<SubView>(forceView ?? "kanban");
  const [search, setSearch] = useState("");
  const [filterChips, setFilterChips] = useState<{ k: string; v: string }[]>([]);
  const [selected, setSelected] = useState<Project | null>(null);
  const [exported, setExported] = useState(false);

  useEffect(() => { if (forceView) setSubView(forceView); }, [forceView]);

  const filtered = store.projects.filter(p => {
    const sub = store.subsidiaryById(p.subsidiaryId);
    if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !(sub?.name.toLowerCase().includes(search.toLowerCase()))) return false;
    return filterChips.every(c => {
      if (c.k === "Company") return sub?.name === c.v;
      if (c.k === "Phase") return p.phase === c.v || (c.v === "Development" && p.phase === "Dev");
      if (c.k === "Year") return String(p.year) === c.v;
      return true;
    });
  });

  function exportReport() {
    const lines = ["Project,Company,Phase,Documents,Sub-projects,Year,Updated",
      ...filtered.map(p => {
        const sub = store.subsidiaryById(p.subsidiaryId);
        return `"${p.title}","${sub?.name}","${p.phase}",${store.docsForProject(p.id).length},${p.subs},${p.year},"${p.updated}"`;
      })];
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-report.csv";
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  }

  const testingCount = store.projects.filter(p => p.phase === "Testing").length;
  const deployedCount = store.projects.filter(p => p.phase === "Deploy" || p.phase === "Deployment").length;
  const totalDocs = store.documents.length;

  const stats = [
    { icon: <svg className="w-[19px] h-[19px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>, num: String(store.projects.length), label: "Active projects", delta: `+${store.projects.length - 8}`, deltaUp: true, iconBg: "bg-indigo-soft", iconColor: "#4F46E5" },
    { icon: <svg className="w-[19px] h-[19px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, num: String(testingCount), label: "In testing phase", iconBg: "bg-amber-soft", iconColor: "#D97706" },
    { icon: <svg className="w-[19px] h-[19px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>, num: String(deployedCount), label: "Deployed this year", delta: "94%", deltaUp: true, iconBg: "bg-emerald-soft", iconColor: "#059669" },
    { icon: <svg className="w-[19px] h-[19px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>, num: String(totalDocs), label: "Documents archived", delta: "+18%", deltaUp: true, iconBg: "bg-rose-soft", iconColor: "#E11D48" },
  ];

  const subViews: { id: SubView; label: string; icon: React.ReactNode }[] = [
    { id: "kanban", label: "Kanban", icon: <IconKanban /> },
    { id: "grid", label: "Grid", icon: <IconSquares /> },
    { id: "timeline", label: "Timeline", icon: <IconTimeline /> },
    { id: "tree", label: "Tree", icon: <IconTree /> },
  ];

  const companyNames = store.subsidiaries.map(s => s.name);
  const phaseOptions = ["Analysis", "Design", "Development", "Testing", "Deployment"];
  const yearOptions = ["2026", "2025"];

  function addFilter() {
    const next: { k: string; v: string } | undefined =
      filterChips.length === 0 ? { k: "Company", v: companyNames[0] } :
      filterChips.length === 1 ? { k: "Phase", v: phaseOptions[0] } :
      filterChips.length === 2 ? { k: "Year", v: yearOptions[0] } : undefined;
    if (next && !filterChips.some(c => c.k === next.k)) setFilterChips([...filterChips, next]);
  }

  return (
    <div className="animate-fade">
      {/* Page head */}
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Executive Overview</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Portfolio-wide view of every project across all subsidiaries, organized along the SDLC pipeline.
          </p>
        </div>
        <div className="ml-auto flex gap-2.5">
          {/* <button onClick={exportReport} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all">
            <IconDownload /> {exported ? "Exported ✓" : "Export report"}
          </button> */}
          <button onClick={() => setSubView("grid")} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-slate-900 text-white shadow-sm hover:bg-slate-800 hover:-translate-y-px transition-all">
            <IconBarChart /> Analytics
          </button>
        </div>
      </div>

      {/* Advanced search */}
      <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[14px_16px] mb-[18px]">
        <div className="flex items-center gap-3">
          <span className="text-indigo-600">
            <IconSearch className="w-5 h-5" />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search across all subsidiaries, projects, and documents…"
            className="flex-1 border-none outline-none text-[14.5px] text-slate-800 placeholder-slate-400 font-sans bg-transparent"
          />
          <span className="text-[11.5px] text-slate-400 font-semibold">{filtered.length} of {store.projects.length} shown</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-[13px] pt-[13px] border-t border-slate-100">
          {filterChips.map((chip, i) => (
            <span key={i} className="inline-flex items-center gap-[7px] bg-slate-100 border border-slate-200 rounded-[9px] px-[11px] py-[5px] text-[12.5px] font-semibold text-slate-700">
              <span className="text-slate-400 font-semibold">{chip.k}:</span>
              {chip.v}
              <button onClick={() => setFilterChips(filterChips.filter((_, j) => j !== i))} className="text-slate-400 hover:bg-slate-200 hover:text-slate-700 rounded-[5px] grid place-items-center w-4 h-4 transition-all">×</button>
            </span>
          ))}
          <button onClick={addFilter} className="inline-flex items-center gap-[7px] bg-white border border-dashed border-slate-300 rounded-[9px] px-[11px] py-[5px] text-[12.5px] font-semibold text-indigo-600 cursor-pointer hover:bg-indigo-soft transition-all">
            + Add filter
          </button>
          {filterChips.length > 0 && (
            <button onClick={() => setFilterChips([])} className="inline-flex items-center gap-[7px] bg-white border border-rose-soft rounded-[9px] px-[11px] py-[5px] text-[12.5px] font-semibold text-rose-600 cursor-pointer">
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6 max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* View toolbar */}
      <div className="flex items-center gap-3 mb-[18px]">
        <div className="flex bg-white border border-slate-200 rounded-[11px] p-1 gap-[3px] shadow-sm">
          {subViews.map((sv) => (
            <button
              key={sv.id}
              onClick={() => setSubView(sv.id)}
              className={`flex items-center gap-[7px] px-[14px] py-2 rounded-lg text-[13px] font-semibold transition-all ${subView === sv.id ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"}`}
            >
              {sv.icon}{sv.label}
            </button>
          ))}
        </div>
        <div className="ml-auto text-[12.5px] text-slate-500">
          Showing <strong className="text-slate-800">{filtered.length} projects</strong> · grouped by SDLC phase
        </div>
      </div>

      {/* Sub views */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm px-4 py-12 text-center">
          <div className="text-[14px] font-semibold text-slate-700 mb-1">No projects match</div>
          <div className="text-[13px] text-slate-400">Try clearing filters or search terms.</div>
        </div>
      ) : (
        <>
          {subView === "kanban" && <KanbanView projects={filtered} onOpen={setSelected} />}
          {subView === "grid" && <GridView projects={filtered} onOpen={setSelected} />}
          {subView === "timeline" && <TimelineView projects={filtered} />}
          {subView === "tree" && <TreeViewComponent projects={filtered} />}
        </>
      )}

      {/* Note */}
      <InfoNote>
        <strong>One dataset, four lenses.</strong> The same portfolio renders as a Kanban pipeline (operational), a Grid (browsable), a Timeline (planning), or a Tree (drill-down). The Tree mirrors the true archive hierarchy — Company › Project › Sub-project › SDLC phase › Documents — with expand/collapse at every level. The advanced search bar and its filter chips persist across all four views, so a leader can scope to "Nexus · 2026 · Testing" once and switch lenses freely.
      </InfoNote>

      <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
