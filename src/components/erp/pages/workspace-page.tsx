import { type Dispatch, type SetStateAction } from "react";
import { type WorkspaceConfig } from "@/components/transport-erp-data";
import { FormCard, PageHeader, TabBar } from "@/components/erp/primitives";
import { LiveMetricGrid } from "@/components/erp/live-metric-grid";
import { TableCard } from "@/components/erp/table-card";

export function WorkspacePage({
  workspace,
  tabs,
  setTabs,
}: {
  workspace: WorkspaceConfig;
  tabs: Record<string, string>;
  setTabs: Dispatch<SetStateAction<Record<string, string>>>;
}) {
  const currentTab = tabs[workspace.id];

  return (
    <section className="space-y-4">
      <PageHeader
        eyebrow="Workspace"
        title={workspace.title}
        description={workspace.subtitle}
        actions={
          <TabBar
            items={workspace.tabs}
            active={currentTab}
            onChange={(id) => setTabs((prev) => ({ ...prev, [workspace.id]: id }))}
          />
        }
      />

      {currentTab === workspace.tabs[0]?.id ? (
        <>
          <LiveMetricGrid collectionId={workspace.id} />
          <TableCard
            title={workspace.table.title}
            description={workspace.table.description}
            table={workspace.table}
            collectionId={workspace.id}
          />
        </>
      ) : (
        <FormCard
          title={workspace.form.title}
          description={workspace.form.description}
          sections={workspace.form.sections}
          aside={workspace.form.aside}
          collectionId={workspace.id}
          onCancel={() => setTabs((prev) => ({ ...prev, [workspace.id]: workspace.tabs[0].id }))}
          onSave={() => setTabs((prev) => ({ ...prev, [workspace.id]: workspace.tabs[0].id }))}
        />
      )}
    </section>
  );
}
