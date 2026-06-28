"use client";

import { useState, useRef } from "react";
import { IconPlus, IconCheck, IconCloud, IconHome, IconFolder, IconArchive, IconNewFolder } from "../icons";
import { PhaseTag, FileIcon, InfoNote } from "../ui";
import { useStore, fileTypeOf, fileSize, type DocStatus } from "@/lib/store";

type UploadItem = { id: string; file: File; type: string; progress: number; done: boolean };

export default function DataEntryView() {
  const store = useStore();
  const [dragging, setDragging] = useState(false);
  const [queue, setQueue] = useState<UploadItem[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState(store.projects[0]?.id ?? "");
  const [meta, setMeta] = useState({
    categoryId: store.categories[2]?.id ?? "",
    phase: "Design",
    year: "2026",
    version: "v1.0",
    status: "Draft" as DocStatus,
  });
  const [description, setDescription] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  const project = store.projects.find(p => p.id === selectedProjectId);
  const sub = project ? store.subsidiaryById(project.subsidiaryId) : null;

  function addFiles(list: FileList | null) {
    if (!list) return;
    const items: UploadItem[] = Array.from(list).map(f => ({
      id: `u${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      file: f, type: fileTypeOf(f.name), progress: 0, done: false,
    }));
    setQueue(q => [...q, ...items]);
    items.forEach(simulateUpload);
  }

  function simulateUpload(item: UploadItem) {
    let p = 0;
    const tick = () => {
      p += Math.random() * 18 + 6;
      if (p >= 100) {
        p = 100;
        setQueue(q => q.map(u => u.id === item.id ? { ...u, progress: 100, done: true } : u));
        return;
      }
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
    if (completed.length === 0 || !selectedProjectId) return;
    completed.forEach(u => {
      store.addDocument({
        name: u.file.name, type: u.type, size: fileSize(u.file.size),
        categoryId: meta.categoryId, phase: meta.phase, year: meta.year, version: meta.version,
        status: meta.status === "Draft" ? "Archived" : meta.status,
        tags: [...tags], uploaded: "Just now",
        projectId: selectedProjectId, subProjectId: null,
        uploadedBy: store.currentUser.initials,
      });
    });
    setQueue(q => q.filter(u => !u.done));
  }

  function saveDrafts() {
    const completed = queue.filter(u => u.done);
    if (completed.length === 0 || !selectedProjectId) return;
    completed.forEach(u => {
      store.addDocument({
        name: u.file.name, type: u.type, size: fileSize(u.file.size),
        categoryId: meta.categoryId, phase: meta.phase, year: meta.year, version: meta.version,
        status: "Draft" as DocStatus, tags: [...tags], uploaded: "Just now",
        projectId: selectedProjectId, subProjectId: null,
        uploadedBy: store.currentUser.initials,
      });
    });
    setQueue(q => q.filter(u => !u.done));
  }

  const completedCount = queue.filter(u => u.done).length;

  return (
    <div className="animate-fade">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-[7px] text-[13px] text-slate-500 mb-4 flex-wrap">
        <a href="#" className="text-slate-500 no-underline px-2 py-[3px] rounded-[7px] hover:bg-slate-100 hover:text-slate-800 transition-all flex items-center gap-1.5">
          <IconHome /> {sub?.name ?? "Workspace"}
        </a>
        <span className="text-slate-300">/</span>
        <span className="text-slate-500 px-2 py-[3px]">Projects</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-900 font-semibold bg-slate-100 px-[9px] py-[3px] rounded-[7px]">{project?.title ?? "Select project"}</span>
      </nav>

      {/* Page head */}
      <div className="flex items-start gap-4 mb-[22px]">
        <div>
          <h1 className="text-[23px] font-extrabold text-slate-900 tracking-[-0.3px]">Upload Documents</h1>
          <p className="text-slate-500 text-[13.5px] mt-[3px] max-w-[560px]">
            Drop files into the project folder, then tag them with metadata. Everything stays organized by SDLC phase.
          </p>
        </div>
        {/* <div className="ml-auto flex gap-2.5">
          <button className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all">
            <IconNewFolder /> New sub-project
          </button>
          <button className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-slate-900 text-white shadow-sm hover:bg-slate-800 hover:-translate-y-px transition-all">
            <IconPlus /> New project
          </button>
        </div> */}
      </div>

      <div className="grid grid-cols-[1.25fr_1fr] gap-[22px] items-start max-[1100px]:grid-cols-1">
        {/* LEFT */}
        <div>
          {/* Project selector */}
          <div className="mb-[18px]">
            <label className="block text-[12.5px] font-semibold text-slate-700 mb-1.5">Target Project</label>
            <select value={selectedProjectId} onChange={e => setSelectedProjectId(e.target.value)} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2716%27%20height%3D%2716%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%2364748B%27%20stroke-width%3D%272%27%3E%3Cpolyline%20points%3D%276%209%2012%2015%2018%209%27/%3E%3C/svg%3E')] bg-no-repeat bg-[right_12px_center] cursor-pointer">
              {store.projects.map(p => {
                const s = store.subsidiaryById(p.subsidiaryId);
                return <option key={p.id} value={p.id}>{s?.name} — {p.title}</option>;
              })}
            </select>
          </div>

          {/* Dropzone */}
          <input ref={fileInput} type="file" multiple className="hidden" onChange={e => addFiles(e.target.files)} />
          <div
            onClick={() => fileInput.current?.click()}
            onDragEnter={(e) => { e.preventDefault(); setDragging(true); }}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={(e) => { e.preventDefault(); setDragging(false); }}
            onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }}
            className={`border-2 border-dashed rounded-[16px] px-6 py-[38px] text-center cursor-pointer transition-all
              ${dragging
                ? "border-teal-600 bg-gradient-to-b from-teal-soft to-white"
                : "border-slate-300 bg-gradient-to-b from-slate-50 to-white hover:border-teal-600 hover:bg-gradient-to-b hover:from-teal-soft hover:to-white"
              }`}
          >
            <div className={`w-16 h-16 rounded-[18px] bg-white border border-slate-200 grid place-items-center mx-auto mb-4 shadow-md transition-all ${dragging ? "border-teal-600 -translate-y-1" : ""}`}>
              <IconCloud className="text-teal-600" />
            </div>
            <h3 className="text-[16px] font-bold text-slate-900">Drag &amp; drop files here</h3>
            <p className="text-slate-500 text-[13px] mt-[5px]">Upload contracts, specs, test plans, manuals — any project document</p>
            <div className="text-slate-400 text-[12px] mt-[14px]">— or —</div>
            <span className="inline-flex mt-1.5 text-teal-600 font-bold text-[13.5px]">Browse from computer</span>
            <div className="mt-4 text-[11.5px] text-slate-400">PDF · DOCX · XLSX · PPTX · PNG · DWG · up to 250 MB each</div>
          </div>

          {queue.length > 0 && (
            <>
              <div className="mt-[18px] mb-[10px] text-[12.5px] font-bold text-slate-600 uppercase tracking-[0.08em]">
                Upload queue · {queue.length} file{queue.length !== 1 ? "s" : ""}
              </div>
              <div className="space-y-2.5">
                {queue.map(u => (
                  <div key={u.id} className="flex items-center gap-[13px] p-[12px_14px] border border-slate-200 rounded-[12px] bg-white">
                    <FileIcon type={u.type} />
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-semibold text-slate-800 truncate">{u.file.name}</div>
                      <div className="text-[11.5px] text-slate-500 mt-[5px] flex items-center gap-2">
                        <span>{fileSize(u.file.size)}</span><span>·</span>
                        <span>{u.done ? "complete" : "uploading…"}</span>
                      </div>
                      {!u.done && (
                        <div className="h-[6px] rounded-[6px] bg-slate-200 overflow-hidden mt-[7px]">
                          <div className="h-full rounded-[6px] bg-gradient-to-r from-teal-600 to-indigo-600 transition-all" style={{ width: `${u.progress}%` }} />
                        </div>
                      )}
                    </div>
                    {u.done ? (
                      <span className="w-[22px] h-[22px] rounded-full bg-emerald-600 grid place-items-center flex-none">
                        <IconCheck className="text-white" />
                      </span>
                    ) : (
                      <span className="text-[11.5px] font-bold text-slate-600 w-[38px] text-right flex-none">{Math.round(u.progress)}%</span>
                    )}
                    <button onClick={() => setQueue(q => q.filter(x => x.id !== u.id))} className="w-7 h-7 rounded-[7px] grid place-items-center text-slate-400 hover:bg-rose-soft hover:text-rose-600 transition-all flex-none" title="Remove from queue">×</button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Folder tree */}
          <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-4 mt-5">
            <div className="text-[13.5px] font-bold text-slate-900 flex items-center gap-[9px] mb-[3px]">
              <IconFolder className="w-4 h-4 text-indigo-600" />
              Folder structure
            </div>
            <div className="text-[12.5px] text-slate-500 mb-[10px]">Nested folders organized by SDLC phase</div>
            <div className="text-[13.5px]">
              {store.projects.slice(0, 5).map(p => {
                const s = store.subsidiaryById(p.subsidiaryId);
                const isSel = p.id === selectedProjectId;
                return (
                  <div key={p.id}>
                    <div onClick={() => setSelectedProjectId(p.id)} className={`flex items-center gap-[9px] px-[10px] py-2 rounded-[9px] cursor-pointer hover:bg-slate-100 ${isSel ? "bg-indigo-soft text-indigo-600 font-semibold" : "text-slate-700"}`}>
                      <IconFolder className="w-[17px] h-[17px] flex-none" />
                      {p.title}
                      <span className="ml-auto text-[11px] text-slate-400 font-semibold">{store.docsForProject(p.id).length} files</span>
                    </div>
                    {isSel && store.subProjectsForProject(p.id).map(sp => (
                      <div key={sp.id} className="ml-[22px] border-l-[1.5px] border-slate-200 pl-1.5">
                        <div className="flex items-center gap-[9px] px-[10px] py-2 rounded-[9px] cursor-pointer text-slate-400 hover:bg-slate-100">
                          <IconFolder className="w-[17px] h-[17px] flex-none" />
                          {sp.name}
                          <span className="ml-auto text-[11px] text-slate-400 font-semibold">{store.docsForSubProject(sp.id).length} files</span>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT: Metadata form */}
        <div className="bg-white border border-slate-200 rounded-[14px] shadow-sm p-5">
          <div className="text-[15px] font-bold text-slate-900 flex items-center gap-[9px] mb-[3px]">
            <svg className="w-[17px] h-[17px] text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7V4a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v3"/>
              <path d="M9 20h6"/><path d="M12 4v16"/>
            </svg>
            Document Metadata
          </div>
          <div className="text-[12.5px] text-slate-500 mb-4">Applied to all queued files · editable per-file after</div>

          <label className="block mb-[14px]">
            <span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
              Document Category <span className="text-rose-600">*</span>
            </span>
            <select value={meta.categoryId} onChange={e => setMeta({ ...meta, categoryId: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2716%27%20height%3D%2716%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%2364748B%27%20stroke-width%3D%272%27%3E%3Cpolyline%20points%3D%276%209%2012%2015%2018%209%27/%3E%3C/svg%3E')] bg-no-repeat bg-[right_12px_center] cursor-pointer">
              {store.categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>

          <div className="grid grid-cols-2 gap-3 mb-[14px]">
            <label className="block">
              <span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 block">SDLC Phase</span>
              <select value={meta.phase} onChange={e => setMeta({ ...meta, phase: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2716%27%20height%3D%2716%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%2364748B%27%20stroke-width%3D%272%27%3E%3Cpolyline%20points%3D%276%209%2012%2015%2018%209%27/%3E%3C/svg%3E')] bg-no-repeat bg-[right_12px_center] cursor-pointer">
                <option>Design</option><option>Initiation</option><option>Analysis</option>
                <option>Development</option><option>Testing</option><option>Deployment</option>
              </select>
            </label>
            <label className="block">
              <span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                Year <span className="text-rose-600">*</span>
              </span>
              <select value={meta.year} onChange={e => setMeta({ ...meta, year: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2716%27%20height%3D%2716%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%2364748B%27%20stroke-width%3D%272%27%3E%3Cpolyline%20points%3D%276%209%2012%2015%2018%209%27/%3E%3C/svg%3E')] bg-no-repeat bg-[right_12px_center] cursor-pointer">
                <option>2026</option><option>2025</option><option>2024</option><option>2023</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-[14px]">
            <label className="block">
              <span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                Version <span className="text-rose-600">*</span>
              </span>
              <input type="text" value={meta.version} onChange={e => setMeta({ ...meta, version: e.target.value })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" />
            </label>
            <label className="block">
              <span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 block">Status</span>
              <select value={meta.status} onChange={e => setMeta({ ...meta, status: e.target.value as DocStatus })} className="w-full h-[42px] border border-slate-200 rounded-[10px] px-[13px] text-[13.5px] text-slate-800 bg-white focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%2716%27%20height%3D%2716%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%2364748B%27%20stroke-width%3D%272%27%3E%3Cpolyline%20points%3D%276%209%2012%2015%2018%209%27/%3E%3C/svg%3E')] bg-no-repeat bg-[right_12px_center] cursor-pointer">
                <option>Draft</option><option>In Review</option><option>Approved</option><option>Archived</option>
              </select>
            </label>
          </div>

          <label className="block mb-[14px]">
            <span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 block">Tags</span>
            <div className="border border-slate-200 rounded-[10px] p-2 flex flex-wrap gap-[7px] min-h-[42px] items-center focus-within:border-indigo-600 focus-within:shadow-[0_0_0_4px_rgba(79,70,229,0.35)]" onClick={() => document.getElementById("tag-inp")?.focus()}>
              {tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1.5 bg-indigo-soft text-indigo-600 text-[12px] font-semibold px-[9px] py-1 rounded-[7px]">
                  {tag}
                  <button onClick={(e) => { e.stopPropagation(); setTags(tags.filter(t => t !== tag)); }} className="text-indigo-600 opacity-70 hover:opacity-100 grid place-items-center">×</button>
                </span>
              ))}
              <input id="tag-inp" type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }} placeholder="Add tag…" className="border-none outline-none flex-1 min-w-[90px] text-[13px] py-1 px-1 font-sans bg-transparent" />
            </div>
          </label>

          <label className="block mb-[14px]">
            <span className="text-[12.5px] font-semibold text-slate-700 mb-1.5 block">Description</span>
            <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Optional description for this batch of documents…" className="w-full min-h-[74px] border border-slate-200 rounded-[10px] px-[13px] py-[11px] text-[13.5px] text-slate-800 bg-white resize-y focus:outline-none focus:border-indigo-600 focus:shadow-[0_0_0_4px_rgba(79,70,229,0.35)] font-sans" />
          </label>

          <div className="flex gap-2.5 mt-1.5">
            <button onClick={saveDrafts} disabled={completedCount === 0} className="flex-1 inline-flex items-center justify-center h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              Save as draft
            </button>
            <button onClick={archiveQueue} disabled={completedCount === 0} className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[10px] font-semibold text-[13.5px] bg-teal-600 text-white shadow-[0_4px_12px_rgba(13,148,136,0.3)] hover:bg-teal-700 hover:-translate-y-px transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0">
              <IconArchive className="w-[17px] h-[17px]" /> Archive {completedCount} file{completedCount !== 1 ? "s" : ""}
            </button>
          </div>
        </div>
      </div>

      <InfoNote>
        <strong>Frictionless by design.</strong> Category &amp; Year dropdowns are pre-filled from the active folder's SDLC phase, drag-and-drop is the primary action, and live progress bars confirm every upload. The breadcrumb trail keeps deep nesting navigable.
      </InfoNote>
    </div>
  );
}
