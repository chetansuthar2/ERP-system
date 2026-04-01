import { type TableConfig } from "@/components/transport-erp-data";

export const simpleTables: Record<string, TableConfig> = {
  expenses: {
    title: "Expenses List",
    description: "Centralize transport-linked expenses with filters, print actions, and pagination.",
    columns: ["S.No", "Reference No", "Related To", "Name", "Date", "Total"],
    rows: [
      ["1", "EXP250", "Vehicle", "-", "17/09/2025 04:23 PM", "700"],
      ["2", "EXP249", "Booking", "LR452", "17/09/2025 03:37 PM", "100"],
      ["3", "EXP248", "Booking", "LR440", "10/09/2025 05:23 PM", "70"],
    ],
    footer: "Page 1 of 10 (91 items)",
  },
};
