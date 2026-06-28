"use client";

import { useState } from "react";
import { StoreProvider, useStore, roleToPersona } from "@/lib/store";
import PersonaBar from "@/components/PersonaBar";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import AdminView from "@/components/views/AdminView";
import DataEntryView from "@/components/views/DataEntryView";
import MyProjectsView from "@/components/views/MyProjectsView";
import ManagementView from "@/components/views/ManagementView";
import SubsidiariesView from "@/components/views/SubsidiariesView";
import CategoriesView from "@/components/views/CategoriesView";
import UsersView from "@/components/views/UsersView";
import FoldersView from "@/components/views/FoldersView";
import RecentView from "@/components/views/RecentView";
import DraftsView from "@/components/views/DraftsView";
import TagsView from "@/components/views/TagsView";
import PermissionsView from "@/components/views/PermissionsView";
import SettingsView from "@/components/views/SettingsView";

type PersonaView = "admin" | "entry" | "mgmt";
type AdminScreen = "dashboard" | "subsidiaries" | "categories" | "users" | "permissions" | "settings";
type EntryScreen = "projects" | "upload" | "folders" | "recent" | "drafts" | "tags";
type MgmtScreen = "overview" | "analytics" | "bycompany" | "reports" | "allprojects" | "timeline";

function Shell() {
  const { currentUser } = useStore();
  const defaultPersona = roleToPersona(currentUser.role);
  const [persona, setPersona] = useState<PersonaView>(defaultPersona);
  const [collapsed, setCollapsed] = useState(false);
  const [adminScreen, setAdminScreen] = useState<AdminScreen>("dashboard");
  const [entryScreen, setEntryScreen] = useState<EntryScreen>("projects");
  const [mgmtScreen, setMgmtScreen] = useState<MgmtScreen>("overview");

  const mgmtSubView: MgmtScreen[] = ["overview", "timeline", "allprojects", "bycompany"];
  const mgmtInitialView = mgmtScreen === "timeline" ? "timeline"
    : mgmtScreen === "allprojects" || mgmtScreen === "bycompany" ? (mgmtScreen === "bycompany" ? "tree" : "grid")
    : "kanban";

  return (
    <>
      <PersonaBar active={persona} onChange={setPersona} />
      <div
        className="grid"
        style={{
          gridTemplateColumns: collapsed ? "72px 1fr" : "248px 1fr",
          height: "calc(100vh - 45px)",
          transition: "grid-template-columns 0.22s ease",
        }}
      >
        <Sidebar
          persona={persona}
          collapsed={collapsed}
          adminScreen={adminScreen}
          onAdminNav={(screen) => setAdminScreen(screen as AdminScreen)}
          entryScreen={entryScreen}
          onEntryNav={(screen) => setEntryScreen(screen as EntryScreen)}
          mgmtScreen={mgmtScreen}
          onMgmtNav={(screen) => setMgmtScreen(screen as MgmtScreen)}
        />
        <main className="flex flex-col overflow-hidden bg-slate-50">
          <TopBar onToggleSidebar={() => setCollapsed(!collapsed)} />
          <div className="flex-1 overflow-y-auto px-7 pt-[26px] pb-[60px]">
            {persona === "admin" && adminScreen === "dashboard"    && <AdminView />}
            {persona === "admin" && adminScreen === "subsidiaries" && <SubsidiariesView />}
            {persona === "admin" && adminScreen === "categories"   && <CategoriesView />}
            {persona === "admin" && adminScreen === "users"        && <UsersView />}
            {persona === "admin" && adminScreen === "permissions"  && <PermissionsView />}
            {persona === "admin" && adminScreen === "settings"     && <SettingsView />}
            {persona === "entry" && entryScreen === "projects"    && <MyProjectsView />}
            {persona === "entry" && entryScreen === "upload"       && <DataEntryView />}
            {persona === "entry" && entryScreen === "folders"      && <FoldersView />}
            {persona === "entry" && entryScreen === "recent"       && <RecentView />}
            {persona === "entry" && entryScreen === "drafts"       && <DraftsView />}
            {persona === "entry" && entryScreen === "tags"         && <TagsView />}
            {persona === "mgmt"  && mgmtScreen === "analytics"     && <ManagementView forceView="grid" />}
            {persona === "mgmt"  && mgmtScreen === "reports"       && <ManagementView forceView="tree" />}
            {persona === "mgmt"  && mgmtSubView.includes(mgmtScreen) && <ManagementView forceView={mgmtInitialView as "kanban" | "grid" | "timeline" | "tree"} />}
          </div>
        </main>
      </div>
    </>
  );
}

export default function Home() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
