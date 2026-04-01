"use client";

import { startTransition, useEffect, useState } from "react";
import { adminNav, workspaceConfigs } from "@/components/transport-erp-data";
import {
  DashboardPage,
  DocumentTrackingPage,
  FuelTrackingPage,
  ReportsPage,
  SchedulePage,
  SettingsPage,
  VehicleMaintenancePage,
} from "@/components/erp/pages/special-pages";
import { UsersPage } from "@/components/erp/pages/users-page";
import { WorkspacePage } from "@/components/erp/pages/workspace-page";
import { Sidebar } from "@/components/erp/sidebar";
import { simpleTables } from "@/components/erp/simple-tables";
import { TableCard } from "@/components/erp/table-card";
import { HeaderPill, IconButton } from "@/components/erp/primitives";
import { findNavLabel } from "@/components/erp/utils";

const initialTabs: Record<string, string> = {
  ...Object.fromEntries(
    Object.values(workspaceConfigs).map((workspace) => [workspace.id, workspace.tabs[0]?.id ?? "list"]),
  ),
  "booking-schedule": "month",
  "vehicle-maintenance": "reminders",
  "document-tracking": "vehicle",
  reports: "transport",
  settings: "company",
  users: "list",
};

export function TransportErpApp() {
  const [activeView, setActiveView] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tabs, setTabs] = useState(initialTabs);

  useEffect(() => {
    try {
      const savedView = window.localStorage.getItem("transport-erp-active-view");
      const savedTabs = window.localStorage.getItem("transport-erp-tabs");

      if (savedView) {
        setActiveView(savedView);
      }

      if (savedTabs) {
        const parsedTabs = JSON.parse(savedTabs) as Record<string, string>;
        setTabs((current) => ({ ...current, ...parsedTabs }));
      }
    } catch {
      // Ignore malformed local storage and keep defaults.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("transport-erp-active-view", activeView);
      window.localStorage.setItem("transport-erp-tabs", JSON.stringify(tabs));
    } catch {
      // Ignore storage write failures.
    }
  }, [activeView, tabs]);

  const activeLabel = findNavLabel(adminNav, activeView);

  const goTo = (id: string) =>
    startTransition(() => {
      setActiveView(id);
      setMobileOpen(false);
    });

  const renderContent = () => {
    if (workspaceConfigs[activeView]) {
      return <WorkspacePage workspace={workspaceConfigs[activeView]} tabs={tabs} setTabs={setTabs} />;
    }
    if (activeView === "dashboard") return <DashboardPage />;
    if (activeView === "booking-schedule") return <SchedulePage tabs={tabs} setTabs={setTabs} />;
    if (activeView === "reports") return <ReportsPage tabs={tabs} setTabs={setTabs} />;
    if (activeView === "vehicle-maintenance") return <VehicleMaintenancePage tabs={tabs} setTabs={setTabs} />;
    if (activeView === "document-tracking") return <DocumentTrackingPage tabs={tabs} setTabs={setTabs} />;
    if (activeView === "fuel-tracking") return <FuelTrackingPage />;
    if (activeView === "settings") return <SettingsPage tabs={tabs} setTabs={setTabs} />;
    if (activeView === "users") {
      return <UsersPage />;
    }

    return (
      <TableCard
        title={simpleTables[activeView]?.title ?? "Workspace"}
        description={simpleTables[activeView]?.description ?? "Preview table"}
        table={simpleTables[activeView] ?? simpleTables.expenses}
        collectionId={activeView}
      />
    );
  };

  return (
    <div className="app-shell h-screen overflow-hidden">
      <div className="flex h-screen overflow-hidden">
        <Sidebar
          nav={adminNav}
          activeView={activeView}
          mobileOpen={mobileOpen}
          onClose={() => setMobileOpen(false)}
          onSelect={goTo}
        />

        {mobileOpen ? (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-slate-950/25 lg:hidden"
          />
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-white">
            <div className="flex flex-wrap items-center gap-3 px-4 py-3 sm:px-5">
              <div className="lg:hidden">
                <IconButton icon="support" label="Open menu" onClick={() => setMobileOpen(true)} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Menu</p>
                <p className="text-lg font-semibold text-[var(--foreground)]">{activeLabel}</p>
              </div>
              <div className="ml-auto flex flex-wrap items-center gap-3">
                <HeaderPill label="+91 7093600258" />
                <HeaderPill label="Booking" onClick={() => goTo("bookings")} />
                <HeaderPill label="Payment" onClick={() => goTo("customer-payments")} />
                <HeaderPill label="2025-2026" />
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-5 lg:px-6 lg:py-5">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}
