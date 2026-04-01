import { type TableConfig } from "@/components/transport-erp-data";

export const usersTable: TableConfig = {
  title: "User List",
  description: "Manage your User",
  columns: ["Full Name", "Email", "Role", "Gender", "Address", "Action"],
  rows: [],
  footer: "1",
};