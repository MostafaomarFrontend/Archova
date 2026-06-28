"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type Role = "Super Administrator" | "Data Entry Specialist" | "Top Management";
export type PersonaView = "admin" | "entry" | "mgmt";

export type Subsidiary = {
  id: string;
  abbr: string;
  name: string;
  color: string;
  status: "active" | "trial";
};

export type Category = {
  id: string;
  color: string;
  name: string;
};

export type User = {
  id: string;
  initials: string;
  name: string;
  email: string;
  role: Role;
  subsidiaryId: string;
  status: "active" | "pending";
};

export type Tag = {
  id: string;
  name: string;
};

export type DocStatus = "Draft" | "In Review" | "Approved" | "Archived";

export type Document = {
  id: string;
  name: string;
  type: string;
  size: string;
  categoryId: string;
  phase: string;
  year: string;
  version: string;
  status: DocStatus;
  tags: string[];
  uploaded: string;
  projectId: string;
  subProjectId: string | null;
  uploadedBy: string;
};

export type SubProject = {
  id: string;
  name: string;
  projectId: string;
};

export type Project = {
  id: string;
  subsidiaryId: string;
  phase: string;
  title: string;
  sub: string;
  pct: number;
  color: string;
  subs: number;
  year: number;
  updated: string;
  ownerInitials: string;
  ownerColor: string;
};

const uid = (p: string) => `${p}${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const SUBSIDIARIES: Subsidiary[] = [
  { id: "s1", abbr: "NX", name: "Nexus", color: "#4F46E5", status: "active" },
  { id: "s2", abbr: "OR", name: "Orion", color: "#0D9488", status: "active" },
  { id: "s3", abbr: "HE", name: "Helios", color: "#0284C7", status: "active" },
  { id: "s4", abbr: "VG", name: "Vanguard", color: "#7C3AED", status: "active" },
  { id: "s5", abbr: "AT", name: "Atlas", color: "#D97706", status: "trial" },
];

const CATEGORIES: Category[] = [
  { id: "c1", color: "#64748B", name: "Contracts & Agreements" },
  { id: "c2", color: "#0284C7", name: "Requirements & Analysis" },
  { id: "c3", color: "#7C3AED", name: "Design & Architecture" },
  { id: "c4", color: "#D97706", name: "Testing & QA Docs" },
  { id: "c5", color: "#0D9488", name: "User Manuals & Guides" },
];

const USERS: User[] = [
  { id: "u1", initials: "AK", name: "Ahmed K.", email: "ahmed.k@meridian.io", role: "Super Administrator", subsidiaryId: "s1", status: "active" },
  { id: "u2", initials: "SM", name: "Sara Mitchell", email: "s.mitchell@nexus.io", role: "Data Entry Specialist", subsidiaryId: "s1", status: "active" },
  { id: "u3", initials: "JP", name: "James Park", email: "j.park@orion.io", role: "Top Management", subsidiaryId: "s2", status: "active" },
  { id: "u4", initials: "LT", name: "Leila Torres", email: "l.torres@helios.io", role: "Data Entry Specialist", subsidiaryId: "s3", status: "active" },
  { id: "u5", initials: "RN", name: "Ravi Nair", email: "r.nair@vanguard.io", role: "Top Management", subsidiaryId: "s4", status: "active" },
  { id: "u6", initials: "CW", name: "Clara Wu", email: "c.wu@atlas.io", role: "Data Entry Specialist", subsidiaryId: "s5", status: "pending" },
];

const TAGS: Tag[] = [
  { id: "t1", name: "api" },
  { id: "t2", name: "payments" },
  { id: "t3", name: "microservices" },
  { id: "t4", name: "architecture" },
  { id: "t5", name: "testing" },
  { id: "t6", name: "deployment" },
  { id: "t7", name: "security" },
  { id: "t8", name: "ux" },
  { id: "t9", name: "database" },
  { id: "t10", name: "analytics" },
];

const PROJECTS: Project[] = [
  { id: "p1", subsidiaryId: "s1", phase: "Analysis", title: "Apollo Banking Platform", sub: "Payments & ledger modernization", pct: 35, color: "#4F46E5", subs: 2, year: 2026, updated: "2h ago", ownerInitials: "SM", ownerColor: "#4F46E5" },
  { id: "p2", subsidiaryId: "s1", phase: "Design", title: "Mobile Wallet SDK", sub: "Cross-platform toolkit", pct: 55, color: "#4F46E5", subs: 1, year: 2026, updated: "5h ago", ownerInitials: "SM", ownerColor: "#4F46E5" },
  { id: "p3", subsidiaryId: "s2", phase: "Dev", title: "Substation Control API", sub: "Real-time command layer", pct: 74, color: "#0D9488", subs: 1, year: 2026, updated: "6h ago", ownerInitials: "JP", ownerColor: "#0284C7" },
  { id: "p4", subsidiaryId: "s3", phase: "Testing", title: "Customer 360 Portal", sub: "Unified account view", pct: 88, color: "#0284C7", subs: 2, year: 2026, updated: "1d ago", ownerInitials: "LT", ownerColor: "#7C3AED" },
  { id: "p5", subsidiaryId: "s4", phase: "Development", title: "Insight BI Suite", sub: "Self-serve dashboards", pct: 68, color: "#7C3AED", subs: 3, year: 2026, updated: "5h ago", ownerInitials: "RN", ownerColor: "#7C3AED" },
  { id: "p6", subsidiaryId: "s2", phase: "Analysis", title: "Grid Telemetry Hub", sub: "IoT data ingestion", pct: 22, color: "#0D9488", subs: 1, year: 2026, updated: "12h ago", ownerInitials: "JP", ownerColor: "#0284C7" },
  { id: "p7", subsidiaryId: "s1", phase: "Testing", title: "Fraud Detection Engine", sub: "ML scoring pipeline", pct: 88, color: "#4F46E5", subs: 1, year: 2025, updated: "1d ago", ownerInitials: "SM", ownerColor: "#4F46E5" },
  { id: "p8", subsidiaryId: "s3", phase: "Deploy", title: "Customer 360 Portal", sub: "Go-live package", pct: 100, color: "#0284C7", subs: 1, year: 2026, updated: "3d ago", ownerInitials: "LT", ownerColor: "#7C3AED" },
];

const SUB_PROJECTS: SubProject[] = [
  { id: "sp1", name: "Payments Module", projectId: "p1" },
  { id: "sp2", name: "Ledger Module", projectId: "p1" },
  { id: "sp3", name: "Wallet Core", projectId: "p2" },
  { id: "sp4", name: "Command Layer", projectId: "p3" },
  { id: "sp5", name: "Portal Frontend", projectId: "p4" },
  { id: "sp6", name: "Analytics Engine", projectId: "p4" },
];

const DOCUMENTS: Document[] = [
  { id: "d1", name: "BRD_Payments_v2.pdf", type: "PDF", size: "2.4 MB", categoryId: "c2", phase: "Analysis", year: "2026", version: "v2.0", status: "Approved", tags: ["payments", "api"], uploaded: "2h ago", projectId: "p1", subProjectId: "sp1", uploadedBy: "SM" },
  { id: "d2", name: "Stakeholder_Interviews.docx", type: "DOC", size: "880 KB", categoryId: "c2", phase: "Analysis", year: "2026", version: "v1.1", status: "In Review", tags: ["payments"], uploaded: "3h ago", projectId: "p1", subProjectId: "sp1", uploadedBy: "SM" },
  { id: "d3", name: "Budget_Allocation_FY2026.xlsx", type: "XLS", size: "410 KB", categoryId: "c2", phase: "Analysis", year: "2026", version: "v1.0", status: "Draft", tags: ["budget"], uploaded: "1d ago", projectId: "p1", subProjectId: "sp1", uploadedBy: "SM" },
  { id: "d4", name: "Wallet_API_Design_v1.pdf", type: "PDF", size: "1.8 MB", categoryId: "c3", phase: "Design", year: "2026", version: "v1.0", status: "Approved", tags: ["wallet", "sdk"], uploaded: "5h ago", projectId: "p2", subProjectId: "sp3", uploadedBy: "SM" },
  { id: "d5", name: "UX_Flow_Map.png", type: "IMG", size: "1.2 MB", categoryId: "c3", phase: "Design", year: "2026", version: "v1.0", status: "Archived", tags: ["ux"], uploaded: "1d ago", projectId: "p2", subProjectId: "sp3", uploadedBy: "SM" },
  { id: "d6", name: "Command_Protocol_Spec_v1.4.pdf", type: "PDF", size: "3.1 MB", categoryId: "c3", phase: "Dev", year: "2026", version: "v1.4", status: "Approved", tags: ["api", "scada"], uploaded: "6h ago", projectId: "p3", subProjectId: "sp4", uploadedBy: "JP" },
  { id: "d7", name: "UAT_Sign-off_Report.pdf", type: "PDF", size: "740 KB", categoryId: "c4", phase: "Testing", year: "2026", version: "v1.0", status: "In Review", tags: ["uat", "qa"], uploaded: "1d ago", projectId: "p4", subProjectId: "sp5", uploadedBy: "LT" },
  { id: "d8", name: "Test_Cases_Matrix.xlsx", type: "XLS", size: "540 KB", categoryId: "c4", phase: "Testing", year: "2026", version: "v4.2", status: "Approved", tags: ["qa"], uploaded: "2d ago", projectId: "p4", subProjectId: "sp5", uploadedBy: "LT" },
  { id: "d9", name: "Go-Live_Runbook.docx", type: "DOC", size: "320 KB", categoryId: "c5", phase: "Deploy", year: "2026", version: "v3.0", status: "Archived", tags: ["deployment"], uploaded: "3d ago", projectId: "p8", subProjectId: null, uploadedBy: "LT" },
  { id: "d10", name: "Integration_Test_Strategy_v1.docx", type: "DOC", size: "640 KB", categoryId: "c4", phase: "Testing", year: "2026", version: "v1.0", status: "Draft", tags: ["testing"], uploaded: "Today, 11:04 AM", projectId: "p7", subProjectId: null, uploadedBy: "SM" },
  { id: "d11", name: "Resource_Planning_Matrix_Q3.xlsx", type: "XLS", size: "220 KB", categoryId: "c2", phase: "Analysis", year: "2026", version: "v2.0", status: "Draft", tags: ["planning"], uploaded: "Yesterday, 3:20 PM", projectId: "p6", subProjectId: null, uploadedBy: "JP" },
  { id: "d12", name: "UX_Wireframes_Checkout_Flow.pdf", type: "PDF", size: "1.4 MB", categoryId: "c3", phase: "Design", year: "2026", version: "v1.0", status: "Draft", tags: ["ux"], uploaded: "2 days ago", projectId: "p5", subProjectId: null, uploadedBy: "RN" },
];

type Store = {
  currentUser: User;
  currentSubsidiaryId: string;
  setCurrentSubsidiary: (id: string) => void;
  subsidiaries: Subsidiary[];
  categories: Category[];
  users: User[];
  tags: Tag[];
  projects: Project[];
  subProjects: SubProject[];
  documents: Document[];

  addSubsidiary: (s: { name: string; abbr: string; color: string; status: "active" | "trial" }) => void;
  updateSubsidiary: (id: string, patch: Partial<Subsidiary>) => void;
  deleteSubsidiary: (id: string) => void;

  addCategory: (c: { name: string; color: string }) => void;
  updateCategory: (id: string, patch: Partial<Category>) => void;
  deleteCategory: (id: string) => void;

  addUser: (u: { name: string; email: string; role: Role; subsidiaryId: string }) => void;
  updateUser: (id: string, patch: Partial<User>) => void;
  deleteUser: (id: string) => void;

  addTag: (name: string) => void;
  deleteTag: (id: string) => void;

  addProject: (p: { subsidiaryId: string; title: string; sub: string; phase: string }) => void;
  updateProject: (id: string, patch: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  addSubProject: (name: string, projectId: string) => void;
  deleteSubProject: (id: string) => void;

  addDocument: (d: Omit<Document, "id">) => void;
  updateDocument: (id: string, patch: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
  archiveDocument: (id: string) => void;

  docsForProject: (projectId: string) => Document[];
  docsForSubProject: (subProjectId: string) => Document[];
  subProjectsForProject: (projectId: string) => SubProject[];
  subsidiaryById: (id: string) => Subsidiary | undefined;
  categoryById: (id: string) => Category | undefined;
  projectName: (id: string) => string;
  subsidiaryName: (id: string) => string;
  docCountForSubsidiary: (subsidiaryId: string) => number;
  projectCountForSubsidiary: (subsidiaryId: string) => number;
  userCountForSubsidiary: (subsidiaryId: string) => number;
  docCountForCategory: (categoryId: string) => number;
  docCountForTag: (name: string) => number;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [subsidiaries, setSubsidiaries] = useState<Subsidiary[]>(SUBSIDIARIES);
  const [categories, setCategories] = useState<Category[]>(CATEGORIES);
  const [users, setUsers] = useState<User[]>(USERS);
  const [tags, setTags] = useState<Tag[]>(TAGS);
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [subProjects, setSubProjects] = useState<SubProject[]>(SUB_PROJECTS);
  const [documents, setDocuments] = useState<Document[]>(DOCUMENTS);
  const [currentSubsidiaryId, setCurrentSubsidiaryId] = useState<string>("s1");

  const currentUser = users[0];

  const addSubsidiary: Store["addSubsidiary"] = (s) =>
    setSubsidiaries((arr) => [...arr, { id: uid("s"), name: s.name, color: s.color, status: s.status, abbr: s.abbr.toUpperCase().slice(0, 3) }]);
  const updateSubsidiary: Store["updateSubsidiary"] = (id, patch) =>
    setSubsidiaries((arr) => arr.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  const deleteSubsidiary: Store["deleteSubsidiary"] = (id) => {
    setSubsidiaries((arr) => arr.filter((x) => x.id !== id));
    setProjects((arr) => arr.filter((p) => p.subsidiaryId !== id));
  };

  const addCategory: Store["addCategory"] = (c) =>
    setCategories((arr) => [...arr, { id: uid("c"), ...c }]);
  const updateCategory: Store["updateCategory"] = (id, patch) =>
    setCategories((arr) => arr.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  const deleteCategory: Store["deleteCategory"] = (id) =>
    setCategories((arr) => arr.filter((x) => x.id !== id));

  const addUser: Store["addUser"] = (u) =>
    setUsers((arr) => [
      ...arr,
      {
        id: uid("u"),
        initials: u.name.split(" ").map((p) => p[0]).join("").toUpperCase().slice(0, 2),
        status: "active",
        ...u,
      },
    ]);
  const updateUser: Store["updateUser"] = (id, patch) =>
    setUsers((arr) => arr.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  const deleteUser: Store["deleteUser"] = (id) => setUsers((arr) => arr.filter((x) => x.id !== id));

  const addTag: Store["addTag"] = (name) => {
    const clean = name.trim().toLowerCase().replace(/\s+/g, "-");
    if (!clean || tags.some((t) => t.name === clean)) return;
    setTags((arr) => [...arr, { id: uid("t"), name: clean }]);
  };
  const deleteTag: Store["deleteTag"] = (id) => setTags((arr) => arr.filter((x) => x.id !== id));

  const phaseBarColor: Record<string, string> = {
    Analysis: "bg-sky-600", Design: "bg-violet-600", Dev: "bg-indigo-600", Development: "bg-indigo-600",
    Testing: "bg-amber-600", Deploy: "bg-emerald-600", Deployment: "bg-emerald-600", Requirements: "bg-sky-600",
  };

  const addProject: Store["addProject"] = (p) => {
    const sub = subsidiaries.find((s) => s.id === p.subsidiaryId);
    setProjects((arr) => [
      {
        id: uid("p"),
        subsidiaryId: p.subsidiaryId,
        phase: p.phase === "Development" ? "Dev" : p.phase,
        title: p.title,
        sub: p.sub || "New project",
        pct: 0,
        color: sub?.color ?? "#4F46E5",
        subs: 0,
        year: new Date().getFullYear(),
        updated: "Just now",
        ownerInitials: currentUser.initials,
        ownerColor: currentUser.role === "Top Management" ? "#7C3AED" : "#4F46E5",
      },
      ...arr,
    ]);
  };
  const updateProject: Store["updateProject"] = (id, patch) =>
    setProjects((arr) => arr.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  const deleteProject: Store["deleteProject"] = (id) => {
    setProjects((arr) => arr.filter((x) => x.id !== id));
    setSubProjects((arr) => arr.filter((sp) => sp.projectId !== id));
    setDocuments((arr) => arr.filter((d) => d.projectId !== id));
  };

  const addSubProject: Store["addSubProject"] = (name, projectId) => {
    setSubProjects((arr) => [...arr, { id: uid("sp"), name, projectId }]);
    setProjects((arr) => arr.map((p) => (p.id === projectId ? { ...p, subs: p.subs + 1 } : p)));
  };
  const deleteSubProject: Store["deleteSubProject"] = (id) => {
    setSubProjects((arr) => arr.filter((x) => x.id !== id));
    setDocuments((arr) => arr.filter((d) => d.subProjectId !== id));
  };

  const addDocument: Store["addDocument"] = (d) => setDocuments((arr) => [{ ...d, id: uid("d") }, ...arr]);
  const updateDocument: Store["updateDocument"] = (id, patch) =>
    setDocuments((arr) => arr.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  const deleteDocument: Store["deleteDocument"] = (id) => setDocuments((arr) => arr.filter((x) => x.id !== id));
  const archiveDocument: Store["archiveDocument"] = (id) =>
    setDocuments((arr) => arr.map((x) => (x.id === id ? { ...x, status: "Archived" } : x)));

  const docsForProject = useCallback(
    (projectId: string) => documents.filter((d) => d.projectId === projectId),
    [documents]
  );
  const docsForSubProject = useCallback(
    (subProjectId: string) => documents.filter((d) => d.subProjectId === subProjectId),
    [documents]
  );
  const subProjectsForProject = useCallback(
    (projectId: string) => subProjects.filter((sp) => sp.projectId === projectId),
    [subProjects]
  );
  const subsidiaryById = useCallback((id: string) => subsidiaries.find((s) => s.id === id), [subsidiaries]);
  const categoryById = useCallback((id: string) => categories.find((c) => c.id === id), [categories]);
  const projectName = useCallback(
    (id: string) => projects.find((p) => p.id === id)?.title ?? "Unknown",
    [projects]
  );
  const subsidiaryName = useCallback(
    (id: string) => subsidiaries.find((s) => s.id === id)?.name ?? "Unknown",
    [subsidiaries]
  );
  const docCountForSubsidiary = useCallback(
    (subsidiaryId: string) =>
      documents.filter((d) => projects.find((p) => p.id === d.projectId)?.subsidiaryId === subsidiaryId).length,
    [documents, projects]
  );
  const projectCountForSubsidiary = useCallback(
    (subsidiaryId: string) => projects.filter((p) => p.subsidiaryId === subsidiaryId).length,
    [projects]
  );
  const userCountForSubsidiary = useCallback(
    (subsidiaryId: string) => users.filter((u) => u.subsidiaryId === subsidiaryId).length,
    [users]
  );
  const docCountForCategory = useCallback(
    (categoryId: string) => documents.filter((d) => d.categoryId === categoryId).length,
    [documents]
  );
  const docCountForTag = useCallback(
    (name: string) => documents.filter((d) => d.tags.includes(name)).length,
    [documents]
  );

  const value: Store = {
    currentUser,
    currentSubsidiaryId,
    setCurrentSubsidiary: setCurrentSubsidiaryId,
    subsidiaries,
    categories,
    users,
    tags,
    projects,
    subProjects,
    documents,
    addSubsidiary,
    updateSubsidiary,
    deleteSubsidiary,
    addCategory,
    updateCategory,
    deleteCategory,
    addUser,
    updateUser,
    deleteUser,
    addTag,
    deleteTag,
    addProject,
    updateProject,
    deleteProject,
    addSubProject,
    deleteSubProject,
    addDocument,
    updateDocument,
    deleteDocument,
    archiveDocument,
    docsForProject,
    docsForSubProject,
    subProjectsForProject,
    subsidiaryById,
    categoryById,
    projectName,
    subsidiaryName,
    docCountForSubsidiary,
    projectCountForSubsidiary,
    userCountForSubsidiary,
    docCountForCategory,
    docCountForTag,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

export function fileTypeOf(name: string): string {
  const ext = name.split(".").pop()?.toUpperCase() || "";
  if (["PDF"].includes(ext)) return "PDF";
  if (["DOC", "DOCX"].includes(ext)) return "DOC";
  if (["XLS", "XLSX"].includes(ext)) return "XLS";
  if (["PNG", "JPG", "JPEG", "GIF", "SVG"].includes(ext)) return "IMG";
  if (["PPT", "PPTX"].includes(ext)) return "PPT";
  if (["DWG"].includes(ext)) return "DWG";
  return "FILE";
}

export function fileSize(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export const AVATAR_GRADIENTS = [
  "from-indigo-600 to-violet-600",
  "from-teal-600 to-sky-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-600",
  "from-emerald-600 to-teal-600",
  "from-sky-500 to-blue-600",
];

export const ROLE_STYLES: Record<string, string> = {
  "Super Administrator": "bg-indigo-soft text-indigo-600",
  "Data Entry Specialist": "bg-teal-soft text-teal-600",
  "Top Management": "bg-violet-soft text-violet-600",
};

export function roleToPersona(role: Role): PersonaView {
  if (role === "Super Administrator") return "admin";
  if (role === "Data Entry Specialist") return "entry";
  return "mgmt";
}

export function personaToRole(p: PersonaView): Role {
  if (p === "admin") return "Super Administrator";
  if (p === "entry") return "Data Entry Specialist";
  return "Top Management";
}

export function getInitials(name: string): string {
  return name.split(" ").map((p) => p[0]).join("").toUpperCase().slice(0, 2);
}
