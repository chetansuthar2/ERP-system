import { type NavGroup } from "@/components/transport-erp-data";

export function findNavLabel(groups: NavGroup[], id: string) {
  return groups.flatMap((group) => group.items).find((item) => item.id === id)?.label ?? "Workspace";
}

export function labelize(value: string) {
  return value
    .split("-")
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join(" ");
}
