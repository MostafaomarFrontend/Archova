"use client";

import { useState, useRef, useEffect } from "react";
import {
  IconDownload, IconKanban, IconSquares,
  IconTimeline, IconTree, IconSearch, IconFile, IconFolder, IconPlus,
  IconCloud, IconCheck, IconArchive, IconNewFolder,
} from "../icons";
import { PhaseTag, PHASE_STYLES, FileIcon, StatCard, InfoNote, RowMenu } from "../ui";
import { useStore, fileTypeOf, fileSize, type DocStatus, type Project, type Document } from "@/lib/store";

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
                    <span className="flex items-center gap-[5px]"><IconFile className="w-[13px] h-[13px]" />{store.docsForProject(card.id).length}</span>
                    <span className="ml-auto flex">
                      <span className="w-[22px] h-[22px] rounded-full border-2 border-white grid place-items-center text-[9px] font-bold text-white" style={{ background: card.ownerColor }}>{card.ownerInitials}</span>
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
              {[["Phase", <PhaseTag key="p" phase={p.phase} cls={PHASE_STYLES[p.phase] || ""} />], ["Documents", <b key="d" className="text-slate-800 font-semibold">{store.docsForProject(p.id).length}</b>], ["Sub-projects", <b key="s" className="text-slate-800 font-semibold">{p.subs}</b>], ["Year", <b key="y" className="text-slate-800 font-semibold">{p.year}</b>]].map(([k, v]) => (
                <div key={String(k)} className="flex justify-between text-[12px] text-slate-500 mb-[9px]"><span>{k}</span>{v}</div>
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
    return { name: p.title, co: sub?.name ?? "�", bars: [bar], milestone: `${p.pct}%`, phase: p.phase };
  });
  return (
    <div>
      <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm overflow-hidden">
        <div className="grid grid-cols-[230px_1fr] border-b border-slate-200">
          <div className="px-[18px] py-[13px] text-[11px] uppercase tracking-[0.1em] text-slate-500 font-bold">Project</div>
          <div className="grid grid-cols-6">
            {MONTHS.map((m) => <span key={m} className="py-[13px] text-center text-[11.5px] font-semibold text-slate-500 border-l border-slate-100">{m}</span>)}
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
                <div key={j} className={`absolute flex items-center px-[9px] text-[10.5px] font-bold text-white whitespace-nowrap overflow-hidden rounded-[7px] shadow-sm ${bar.color} h-[22px] top-[11px]`} style={{ left: bar.left, width: bar.width }}>
                  {row.phase}
                </div>
              ))}
              {row.milestone && <div className="absolute top-[18px] w-[14px] h-[14px] bg-amber-600 rotate-45 border-2 border-white shadow-sm" style={{ left: row.milestone }} />}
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
  label: string; badge?: string; badgeCls?: string; count?: string; color?: string;
  fileType?: string; meta?: { year: string; version: string }; children?: TreeNode[];
};

function TreeNodeItem({ node, depth = 0, forceOpen }: { node: TreeNode; depth?: number; forceOpen?: boolean }) {
  const [open, setOpen] = useState(depth < 2);
  useEffect(() => { if (forceOpen !== undefined) setOpen(forceOpen); }, [forceOpen]);
  if (node.type === "file") {
    return (
      <div className="flex items-center gap-[10px] px-[12px] py-[7px] rounded-lg cursor-pointer text-slate-600 hover:bg-slate-50 hover:text-slate-900">
        <FileIcon type={node.fileType || ""} size="sm" />
        <span className="font-medium text-[13.5px]">{node.label}</span>
        {node.meta && <span className="ml-auto text-[11px] text-slate-400 flex gap-3"><span>{node.meta.year}</span><span>{node.meta.version}</span></span>}
      </div>
    );
  }
  const isCompany = node.type === "company";
  const hasChildren = node.children && node.children.length > 0;
  return (
    <div>
      <div className="flex items-center gap-[10px] px-[12px] py-[9px] rounded-[9px] cursor-pointer hover:bg-slate-50 relative" onClick={() => hasChildren && setOpen(!open)}>
        <span className={`w-4 h-4 flex-none grid place-items-center text-slate-400 transition-transform ${!open && hasChildren ? "-rotate-90" : ""}`}>
          {hasChildren && <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>}
          {!hasChildren && <span className="w-4" />}
        </span>
        {isCompany ? (
          <svg className="w-[18px] h-[18px] flex-none" viewBox="0 0 24 24" fill="none" stroke={node.color || "#4F46E5"} strokeWidth="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>
        ) : (
          <svg className="w-[18px] h-[18px] flex-none" viewBox="0 0 24 24" fill="none" stroke={depth > 0 ? "#94A3B8" : "#64748B"} strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
        )}
        <span className={`font-semibold text-slate-800 ${isCompany ? "text-[14.5px] font-bold text-slate-900" : "text-[13.5px]"}`}>{node.label}</span>
        <div className="ml-auto flex items-center gap-[10px] text-[11.5px] text-slate-400">
          {node.badge && <span className={`text-[10px] font-bold px-[7px] py-[2px] rounded-[6px] ${node.badgeCls}`}>{node.badge}</span>}
          {node.count && <span className="bg-slate-100 text-slate-500 font-semibold px-2 py-[1px] rounded-[7px] text-[11.5px]">{node.count}</span>}
        </div>
      </div>
      {open && node.children && (
        <div className="ml-[17px] border-l-[1.5px] border-[#E9EEF4] pl-2">
          {node.children.map((child, i) => <TreeNodeItem key={i} node={child} depth={depth + 1} forceOpen={forceOpen} />)}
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
        <span className="text-[12px] font-bold uppercase tracking-[0.09em] text-slate-500">Company � Project � Documents</span>
        <div className="ml-auto flex gap-1.5">
          {[["Expand all", true], ["Collapse all", false]].map(([label, exp]) => (
            <button key={String(label)} onClick={() => { setAllExpanded(exp as boolean); setKey(k => k + 1); }} className="text-[12px] font-semibold text-slate-600 border border-slate-200 bg-white rounded-lg px-[11px] py-[5px] hover:border-slate-300 hover:bg-slate-50 transition-all">{label}</button>
          ))}
        </div>
      </div>
      <div className="px-2 py-[10px] pb-[14px]" key={key}>
        {treeData.map((node, i) => <TreeNodeItem key={i} node={node} depth={0} forceOpen={allExpanded} />)}
        {treeData.length === 0 && <div className="px-4 py-8 text-center text-[13px] text-slate-400">No projects to display.</div>}
      </div>
    </div>
  );
}


type UploadItem = { id: string; file: File; type: string; progress: number; done: boolean };

function ProjectDetail({ project, onBack }: { project: Project; onBack: () => void }) {
  const store = useStore();
  const [dragging, setDragging] = useState(false);
  const [queue, setQueue] = useState<UploadItem[]>([]);
  const [meta, setMeta] = useState({
    categoryId: store.categories[2]?.id ?? "",
    phase: project.phase === "Dev" ? "Development" : project.phase,
    year: "2026", version: "v1.0", status: "Draft" as DocStatus,
  });
  const [tags, setTags] = useState<string[]>(["draft"]);
  const [tagInput, setTagInput] = useState("");
  const [viewing, setViewing] = useState<Document | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const replaceInput = useRef<HTMLInputElement>(null);
  const [replaceTarget, setReplaceTarget] = useState<string | null>(null);

  const docs = store.docsForProject(project.id);
  const sub = store.subsidiaryById(project.subsidiaryId);

  function addFiles(list: FileList | null) {
    if (!list) return;
    const items: UploadItem[] = Array.from(list).map(f => ({ id: `u${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, file: f, type: fileTypeOf(f.name), progress: 0, done: false }));
    setQueue(q => [...q, ...items]);
    items.forEach(simulateUpload);
  }

  function simulateUpload(item: UploadItem) {
    let p = 0;
    const tick = () => {
      p += Math.random() * 18 + 6;
      if (p >= 100) { p = 100; setQueue(q => q.map(u => u.id === item.id ? { ...u, progress: 100, done: true } : u)); return; }
      setQueue(q => q.map(u => u.id === item.id ? { ...u, progress: p } : u));
      setTimeout(tick, 220);
    };
    setTimeout(tick, 200);
  }

  function addTag() {
    const t = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (t && !tags.includes(t)) setTags([...tags, t]);
    setTagInput("");
  }

  function archiveQueue() {
    const completed = queue.filter(u => u.done);
    if (completed.length === 0) return;
    completed.forEach(u => {
      store.addDocument({
        name: u.file.name, type: u.type, size: fileSize(u.file.size),
        categoryId: meta.categoryId, phase: meta.phase, year: meta.year, version: meta.version,
        status: (meta.status === "Draft" ? "Archived" : meta.status) as DocStatus,
        tags: [...tags], uploaded: "Just now", projectId: project.id, subProjectId: null,
        uploadedBy: store.currentUser.initials,
      });
    });
    setQueue(q => q.filter(u => !u.done));
  }

  function saveDrafts() {
    const completed = queue.filter(u => u.done);
    if (completed.length === 0) return;
    completed.forEach(u => {
      store.addDocument({
        name: u.file.name, type: u.type, size: fileSize(u.file.size),
        categoryId: meta.categoryId, phase: meta.phase, year: meta.year, version: meta.version,
        status: "Draft" as DocStatus, tags: [...tags], uploaded: "Just now",
        projectId: project.id, subProjectId: null, uploadedBy: store.currentUser.initials,
      });
    });
    setQueue(q => q.filter(u => !u.done));
  }

  function downloadDoc(d: Document) {
    const blob = new Blob([`Archova - ${d.name}\nCategory: ${store.categoryById(d.categoryId)?.name}\nPhase: ${d.phase}\nYear: ${d.year}\nVersion: ${d.version}\nStatus: ${d.status}\nTags: ${d.tags.join(", ")}`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = d.name; a.click();
    URL.revokeObjectURL(url);
  }

  function startReplace(id: string) {
    setReplaceTarget(id);
    replaceInput.current?.click();
  }

  function doReplace(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f || !replaceTarget) return;
    store.updateDocument(replaceTarget, { name: f.name, type: fileTypeOf(f.name), size: fileSize(f.size), uploaded: "Just now", status: "In Review" as DocStatus });
    setReplaceTarget(null);
    if (replaceInput.current) replaceInput.current.value = "";
  }

  const completedCount = queue.filter(u => u.done).length;

  return (
    <div className="animate-fade">
      <nav className="flex items-center gap-[7px] text-[13px] text-slate-500 mb-4 flex-wrap">
        <button onClick={onBack} className="text-slate-500 no-underline px-2 py-[3px] rounded-[7px] hover:bg-slate-100 hover:text-slate-800 transition-all">My Projects</button>
        <span className="text-slate-300">/</span>
        <span className="text-slate-900 font-semibold bg-slate-100 px-[9px] py-[3px] rounded-[7px]">{project.title}</span>
        <PhaseTag phase={project.phase} cls={PHASE_STYLES[project.phase] || "bg-slate-200 text-slate-700"} />
      </nav>
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">{project.title}</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">{project.sub} - {sub?.name}</p>
        </div>
        <div className="ml-auto flex gap-2.5">
          <button onClick={onBack} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all">
            <IconFolder className="w-[17px] h-[17px]" /> Back to projects
          </button>
        </div>
      </div>
      <div className="grid grid-cols-[1.25fr_1fr] gap-[22px] items-start max-[1100px]:grid-cols-1">
        <div>
          <input ref={fileInput} type="file" multiple className="hidden" onChange={e => addFiles(e.target.files)} />
          <div onClick={() => fileInput.current?.click()} onDragEnter={(e) => { e.preventDefault(); setDragging(true); }} onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={(e) => { e.preventDefault(); setDragging(false); }} onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }} className={`border-2 border-dashed rounded-[16px] px-6 py-[38px] text-center cursor-pointer transition-all ${dragging ? "border-teal-600 bg-gradient-to-b from-teal-soft to-white" : "border-slate-300 bg-gradient-to-b from-slate-50 to-white hover:border-teal-600 hover:bg-gradient-to-b hover:from-teal-soft hover:to-white"}`}>
            <div className={`w-16 h-16 rounded-[18px] bg-white border border-slate-200 grid place-items-center mx-auto mb-4 shadow-md transition-all ${dragging ? "border-teal-600 -translate-y-1" : ""}`}><IconCloud className="text-teal-600" /></div>
            <h3 className="text-[16px] font-bold text-slate-900">Drag &amp; drop files here</h3>
            <p className="text-slate-500 text-[13px] mt-[5px]">Upload contracts, specs, test plans, manuals - any project document</p>
            <div className="text-slate-400 text-[12px] mt-[14px]">- or -</div>
            <span className="inline-flex mt-1.5 text-teal-600 font-bold text-[13.5px]">Browse from computer</span>
            <div className="mt-4 text-[11.5px] text-slate-400">PDF - DOCX - XLSX - PPTX - PNG - DWG - up to 250 MB each</div>
          </div>
          {queue.length > 0 && (
            <>
              <div className="mt-[18px] mb-[10px] text-[12.5px] font-bold text-slate-600 uppercase tracking-[0.08em]">Upload queue - {queue.length} file{queue.length !== 1 ? "s" : ""}</div>
              <div className="space-y-2.5">
                {queue.map(u => (
                  <div key={u.id} className="flex items-center gap-[13px] p-[12px_14px] border border-slate-200 rounded-[12px] bg-white">
                    <FileIcon type={u.type} />
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-semibold text-slate-800 truncate">{u.file.name}</div>
                      <div className="text-[11.5px] text-slate-500 mt-[5px] flex items-center gap-2"><span>{fileSize(u.file.size)}</span><span>.</span><span>{u.done ? "complete" : "uploading..."}</span></div>
                      {!u.done && <div className="h-[6px] rounded-[6px] bg-slate-200 overflow-hidden mt-[7px]"><div className="h-full rounded-[6px] bg-gradient-to-r from-teal-600 to-indigo-600 transition-all" style={{ width: `${u.progress}%` }} /></div>}
                    </div>
                    {u.done ? <span className="w-[22px] h-[22px] rounded-full bg-emerald-600 grid place-items-center flex-none"><IconCheck className="text-white" /></span> : <span className="text-[11.5px] font-bold text-slate-600 w-[38px] text-right flex-none">{Math.round(u.progress)}%</span>}
                    <button onClick={() => setQueue(q => q.filter(x => x.id !== u.id))} className="w-7 h-7 rounded-[7px] grid place-items-center text-slate-400 hover:bg-rose-soft hover:text-rose-600 transition-all flex-none" title="Remove from queue">x</button>
                  </div>
                ))}
              </div>
            </>
          )}
          <div className="mt-[22px] mb-[10px] text-[12.5px] font-bold text-slate-600 uppercase tracking-[0.08em]">Documents - {docs.length}</div>
          <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm">
            <input ref={replaceInput} type="file" className="hidden" onChange={doReplace} />
            {docs.length === 0 && <div className="px-4 py-10 text-center text-[13px] text-slate-400">No documents yet. Drop files above to get started.</div>}
            {docs.map((d) => (
              <div key={d.id} className="flex items-center gap-[14px] px-4 py-[14px] border-b border-slate-100 last:border-b-0 hover:bg-slate-50 transition-colors">
                <FileIcon type={d.type} />
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-slate-900 text-[14px] truncate">{d.name}</div>
                  <div className="text-[12px] text-slate-500 mt-[2px] flex gap-2 flex-wrap"><span>{store.categoryById(d.categoryId)?.name}</span><span>.</span><span>{d.size}</span><span>.</span><span>{d.version}</span><span>.</span><span>{d.uploaded}</span></div>
                </div>
                <span className={`text-[11px] font-semibold px-[10px] py-[3px] rounded-[20px] whitespace-nowrap ${d.status === "Archived" ? "bg-emerald-soft text-emerald-600" : d.status === "Approved" ? "bg-sky-soft text-sky-600" : d.status === "In Review" ? "bg-amber-soft text-amber-600" : "bg-slate-100 text-slate-600"}`}>{d.status}</span>
                <RowMenu items={[{ label: "View", onClick: () => setViewing(d) }, { label: "Download", onClick: () => downloadDoc(d) }, { label: "Replace", onClick: () => startReplace(d.id) }, { label: "Delete", onClick: () => store.deleteDocument(d.id), danger: true }]} />
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-5">
          <div className="text-[15px] font-bold text-slate-900 flex items-center gap-[9px] mb-[3px]">
            <svg className="w-[17px] h-[17px] text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7V4a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>
            Document Metadata
          </div>
          <div className="text-[12.5px] text-slate-500 mb-4">Applied to all queued files - editable per-file after</div>
          <label className="block mb-[14px]">
            <span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">Document Category <span className="text-rose-600">*</span></span>
            <select value={meta.categoryId} onChange={e => setMeta({ ...meta, categoryId: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none cursor-pointer">
              {store.categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3 mb-[14px]">
            <label className="block"><span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 block">SDLC Phase</span>
              <select value={meta.phase} onChange={e => setMeta({ ...meta, phase: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none cursor-pointer">
                <option>Design</option><option>Initiation</option><option>Analysis</option><option>Development</option><option>Testing</option><option>Deployment</option>
              </select>
            </label>
            <label className="block"><span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">Year <span className="text-rose-600">*</span></span>
              <select value={meta.year} onChange={e => setMeta({ ...meta, year: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none cursor-pointer">
                <option>2026</option><option>2025</option><option>2024</option><option>2023</option>
              </select>
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-[14px]">
            <label className="block"><span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">Version <span className="text-rose-600">*</span></span>
              <input type="text" value={meta.version} onChange={e => setMeta({ ...meta, version: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" />
            </label>
            <label className="block"><span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 block">Status</span>
              <select value={meta.status} onChange={e => setMeta({ ...meta, status: e.target.value as DocStatus })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none cursor-pointer">
                <option>Draft</option><option>In Review</option><option>Approved</option><option>Archived</option>
              </select>
            </label>
          </div>
          <label className="block mb-[14px]">
            <span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 block">Tags</span>
            <div className="border border-slate-200 rounded-[10px] p-2 flex flex-wrap gap-[7px] min-h-[42px] items-center focus-within:border-indigo-600 focus-within:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" onClick={() => document.getElementById("mp-tag-inp")?.focus()}>
              {tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1.5 bg-indigo-soft text-indigo-600 text-[12px] font-semibold px-[9px] py-1 rounded-[7px]">{tag}
                  <button onClick={(e) => { e.stopPropagation(); setTags(tags.filter(t => t !== tag)); }} className="text-indigo-600 opacity-70 hover:opacity-100 grid place-items-center">x</button>
                </span>
              ))}
              <input id="mp-tag-inp" type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }} placeholder="Add tag..." className="border-none outline-none flex-1 min-w-[90px] text-[13px] py-1 px-1 font-sans bg-transparent" />
            </div>
          </label>
          <div className="flex gap-2.5 mt-1.5">
            <button onClick={saveDrafts} disabled={completedCount === 0} className="flex-1 inline-flex items-center justify-center h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed">Save as draft</button>
            <button onClick={archiveQueue} disabled={completedCount === 0} className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 hover:-translate-y-px transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0">
              <IconArchive className="w-[17px] h-[17px]" /> Archive {completedCount} file{completedCount !== 1 ? "s" : ""}
            </button>
          </div>
        </div>
      </div>
      {viewing && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm grid place-items-center p-6" onClick={() => setViewing(null)}>
          <div className="bg-white rounded-[14px] shadow-lg w-full max-w-[520px] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
              <FileIcon type={viewing.type} />
              <div className="min-w-0 flex-1"><div className="font-bold text-slate-900 text-[15px] truncate">{viewing.name}</div><div className="text-[12px] text-slate-500 mt-[2px]">{viewing.size} - {viewing.version}</div></div>
              <button onClick={() => setViewing(null)} className="w-9 h-9 rounded-[9px] grid place-items-center text-slate-500 hover:bg-slate-100 text-[18px]">x</button>
            </div>
            <div className="p-5 space-y-3">
              {[["Category", store.categoryById(viewing.categoryId)?.name ?? "-"], ["SDLC Phase", viewing.phase], ["Year", viewing.year], ["Version", viewing.version], ["Status", viewing.status], ["Uploaded", viewing.uploaded], ["Tags", viewing.tags.join(", ") || "-"]].map(([k, v]) => (
                <div key={String(k)} className="flex justify-between text-[13px]"><span className="text-slate-500 font-semibold">{k}</span><span className="text-slate-800 font-semibold text-right max-w-[60%] truncate">{v}</span></div>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex gap-2.5 justify-end">
              <button onClick={() => downloadDoc(viewing)} className="inline-flex items-center gap-2 h-9 px-4 rounded-[10px] font-semibold text-[13px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all"><IconDownload className="w-[15px] h-[15px]" /> Download</button>
              <button onClick={() => { startReplace(viewing.id); setViewing(null); }} className="inline-flex items-center gap-2 h-9 px-4 rounded-[10px] font-semibold text-[13px] bg-slate-900 text-white hover:bg-slate-800 transition-all"><IconCloud className="w-[15px] h-[15px]" /> Replace</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MyProjectsView() {
  const store = useStore();
  const [subView, setSubView] = useState<SubView>("kanban");
  const [selected, setSelected] = useState<Project | null>(null);
  const [search, setSearch] = useState("");
  const [filterChips, setFilterChips] = useState<{ k: string; v: string }[]>([]);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProject, setNewProject] = useState({ title: "", subsidiaryId: store.subsidiaries[0]?.id ?? "", phase: "Analysis", sub: "" });
  const [exported, setExported] = useState(false);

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

  function addProject() {
    if (!newProject.title.trim()) return;
    store.addProject(newProject);
    setNewProject({ title: "", subsidiaryId: store.subsidiaries[0]?.id ?? "", phase: "Analysis", sub: "" });
    setShowNewProject(false);
  }

  function exportReport() {
    const lines = ["Project,Company,Phase,Documents,Year,Updated", ...filtered.map(p => { const sub = store.subsidiaryById(p.subsidiaryId); return `"${p.title}","${sub?.name}","${p.phase}",${store.docsForProject(p.id).length},${p.year},"${p.updated}"`; })];
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "my-projects-report.csv"; a.click();
    URL.revokeObjectURL(url);
    setExported(true); setTimeout(() => setExported(false), 2000);
  }

  const stats = [
    { icon: <IconFolder className="w-[19px] h-[19px]" />, num: String(store.projects.length), label: "My projects", delta: `+${Math.max(0, store.projects.length - 4)}`, deltaUp: true, iconBg: "bg-indigo-soft", iconColor: "#4F46E5" },
    { icon: <IconFile className="w-[19px] h-[19px]" />, num: String(store.documents.length), label: "Documents", iconBg: "bg-sky-soft", iconColor: "#0284C7" },
    { icon: <IconArchive className="w-[19px] h-[19px]" />, num: String(store.documents.filter(d => d.status === "Archived").length), label: "Archived", iconBg: "bg-emerald-soft", iconColor: "#059669" },
    { icon: <svg className="w-[19px] h-[19px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>, num: String(store.documents.filter(d => d.status === "Draft").length), label: "Drafts pending", iconBg: "bg-amber-soft", iconColor: "#D97706" },
  ];

  const subViews: { id: SubView; label: string; icon: React.ReactNode }[] = [
    { id: "kanban", label: "Kanban", icon: <IconKanban /> },
    { id: "grid", label: "Grid", icon: <IconSquares /> },
    { id: "timeline", label: "Timeline", icon: <IconTimeline /> },
    { id: "tree", label: "Tree", icon: <IconTree /> },
  ];

  if (selected) {
    const current = store.projects.find(p => p.id === selected.id) || selected;
    return <ProjectDetail project={current} onBack={() => setSelected(null)} />;
  }

  const companyNames = store.subsidiaries.map(s => s.name);

  function addFilter() {
    const next = filterChips.length === 0 ? { k: "Company", v: companyNames[0] } :
      filterChips.length === 1 ? { k: "Phase", v: "Analysis" } :
      filterChips.length === 2 ? { k: "Year", v: "2026" } : null;
    if (next && !filterChips.some(c => c.k === next.k)) setFilterChips([...filterChips, next]);
  }

  return (
    <div className="animate-fade">
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">My Projects</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">Your assigned projects across subsidiaries, organized along the SDLC pipeline. Open a project to manage its documents.</p>
        </div>
        <div className="ml-auto flex gap-2.5">
          {/* <button onClick={exportReport} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all"><IconDownload /> {exported ? "Exported ok" : "Export report"}</button> */}
          <button onClick={() => setShowNewProject(!showNewProject)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-slate-900 text-white shadow-sm hover:bg-slate-800 hover:-translate-y-px transition-all"><IconPlus /> New project</button>
        </div>
      </div>
      {showNewProject && (
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[18px] mb-[18px] animate-fade">
          <div className="text-[15px] font-bold text-slate-900 mb-4 flex items-center gap-2"><IconNewFolder className="w-[17px] h-[17px] text-teal-600" /> New Project</div>
          <div className="grid grid-cols-3 gap-4 max-[700px]:grid-cols-1">
            <div><label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Project Title</label><input type="text" placeholder="e.g. Payments Gateway" value={newProject.title} onChange={e => setNewProject({ ...newProject, title: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" /></div>
            <div><label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Subsidiary</label><select value={newProject.subsidiaryId} onChange={e => setNewProject({ ...newProject, subsidiaryId: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none cursor-pointer">{store.subsidiaries.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
            <div><label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">SDLC Phase</label><select value={newProject.phase} onChange={e => setNewProject({ ...newProject, phase: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none cursor-pointer"><option>Analysis</option><option>Design</option><option>Development</option><option>Testing</option><option>Deployment</option></select></div>
          </div>
          <div className="mt-4"><label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Short description</label><input type="text" placeholder="e.g. Cross-platform payments toolkit" value={newProject.sub} onChange={e => setNewProject({ ...newProject, sub: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" /></div>
          <div className="flex gap-2.5 mt-4"><button onClick={addProject} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 transition-all"><IconPlus className="w-[15px] h-[15px]" /> Create project</button><button onClick={() => setShowNewProject(false)} className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all">Cancel</button></div>
        </div>
      )}
      <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-[14px_16px] mb-[18px]">
        <div className="flex items-center gap-3">
          <span className="text-indigo-600"><IconSearch className="w-5 h-5" /></span>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search your projects and documents..." className="flex-1 border-none outline-none text-[14.5px] text-slate-800 placeholder-slate-400 font-sans bg-transparent" />
          <span className="text-[11.5px] text-slate-400 font-semibold">{filtered.length} of {store.projects.length} shown</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-[13px] pt-[13px] border-t border-slate-100">
          {filterChips.map((chip, i) => (
            <span key={i} className="inline-flex items-center gap-[7px] bg-slate-100 border border-slate-200 rounded-[9px] px-[11px] py-[5px] text-[12.5px] font-semibold text-slate-700"><span className="text-slate-400 font-semibold">{chip.k}:</span>{chip.v}<button onClick={() => setFilterChips(filterChips.filter((_, j) => j !== i))} className="text-slate-400 hover:bg-slate-200 hover:text-slate-700 rounded-[5px] grid place-items-center w-4 h-4 transition-all">x</button></span>
          ))}
          <button onClick={addFilter} className="inline-flex items-center gap-[7px] bg-white border border-dashed border-slate-300 rounded-[9px] px-[11px] py-[5px] text-[12.5px] font-semibold text-indigo-600 cursor-pointer hover:bg-indigo-soft transition-all">+ Add filter</button>
          {filterChips.length > 0 && <button onClick={() => setFilterChips([])} className="inline-flex items-center gap-[7px] bg-white border border-rose-soft rounded-[9px] px-[11px] py-[5px] text-[12.5px] font-semibold text-rose-600 cursor-pointer">Clear all</button>}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 mb-6 max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1">
        {stats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>
      <div className="flex items-center gap-3 mb-[18px]">
        <div className="flex bg-white border border-slate-200 rounded-[11px] p-1 gap-[3px] shadow-sm">
          {subViews.map((sv) => (<button key={sv.id} onClick={() => setSubView(sv.id)} className={`flex items-center gap-[7px] px-[14px] py-2 rounded-lg text-[13px] font-semibold transition-all ${subView === sv.id ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"}`}>{sv.icon}{sv.label}</button>))}
        </div>
        <div className="ml-auto text-[12.5px] text-slate-500">Showing <strong className="text-slate-800">{filtered.length} projects</strong> - grouped by SDLC phase</div>
      </div>
      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm px-4 py-12 text-center"><div className="text-[14px] font-semibold text-slate-700 mb-1">No projects match</div><div className="text-[13px] text-slate-400">Try clearing filters or search terms.</div></div>
      ) : (
        <>{subView === "kanban" && <KanbanView projects={filtered} onOpen={setSelected} />}{subView === "grid" && <GridView projects={filtered} onOpen={setSelected} />}{subView === "timeline" && <TimelineView projects={filtered} />}{subView === "tree" && <TreeViewComponent projects={filtered} />}</>
      )}
      <InfoNote><strong>One dataset, four lenses.</strong> The same projects render as a Kanban pipeline, a Grid, a Timeline, or a Tree. Click any project card to open its document workspace - upload, view, replace, or download files using the same metadata-driven archive flow as the Upload screen.</InfoNote>
    </div>
  );
}
