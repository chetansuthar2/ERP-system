import { simpleTables } from "@/components/erp/simple-tables";
import { usersTable } from "@/components/erp/users-data";
import { workspaceConfigs } from "@/components/transport-erp-data";

export type SeedTable = {
  title: string;
  description: string;
  columns: string[];
  rows: string[][];
  footer?: string;
};

const workspaceTables = Object.fromEntries(
  Object.entries(workspaceConfigs).map(([key, workspace]) => [key, workspace.table])
);

export const seedTables: Record<string, SeedTable> = {
  ...workspaceTables,
  ...simpleTables,
  users: usersTable,
};

export function getSeedTable(collection: string) {
  return seedTables[collection];
}