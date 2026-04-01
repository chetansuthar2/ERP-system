"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/erp/icon";
import { ActionButton, Panel } from "@/components/erp/primitives";

type UserRow = {
  id: string;
  cells: string[];
};

type UserFormState = {
  id?: string;
  fullName: string;
  email: string;
  address: string;
  gender: string;
  role: string;
};

const permissionEntities = [
  "AttendanceTracking",
  "Bank",
  "BankTransaction",
  "Booking",
  "ChartOfAccount",
  "Customer",
  "CustomerPayment",
  "CustomerReports",
  "DocumentMapping",
  "DocumentTracking",
];

const permissionColumns = ["View", "Create", "Update", "Delete", "Admin", "Approve"];

const defaultPermissions: Record<string, boolean> = {
  "Bank:view": true,
  "Booking:view": true,
  "Booking:create": true,
  "Booking:update": true,
  "Customer:view": true,
  "CustomerPayment:view": true,
  "CustomerReports:view": true,
  "DocumentTracking:view": true,
};

const blankForm: UserFormState = {
  fullName: "",
  email: "",
  address: "",
  gender: "Male",
  role: "User",
};

export function UsersPage() {
  const [mode, setMode] = useState<"list" | "edit">("list");
  const [rows, setRows] = useState<UserRow[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<UserFormState>(blankForm);
  const [permissions, setPermissions] = useState<Record<string, boolean>>(defaultPermissions);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/records/users", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Failed to load users");
      }

      const data = (await response.json()) as { items?: UserRow[] };
      setRows(data.items ?? []);
    } catch (loadError) {
      setRows([]);
      setError(loadError instanceof Error ? loadError.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useState(() => {
    void loadUsers();
  });

  const filteredRows = useMemo(() => {
    const lowered = query.toLowerCase();
    return rows.filter((row) => row.cells.join(" ").toLowerCase().includes(lowered));
  }, [rows, query]);

  const openAdd = () => {
    setForm(blankForm);
    setPermissions(defaultPermissions);
    setMode("edit");
  };

  const openEdit = (row: UserRow) => {
    setForm({
      id: row.id,
      fullName: row.cells[0] ?? "",
      email: row.cells[1] ?? "",
      role: row.cells[2] ?? "User",
      gender: row.cells[3] ?? "Male",
      address: row.cells[4] ?? "",
    });
    setMode("edit");
  };

  const deleteUser = async (id: string) => {
    if (!window.confirm("Delete user?")) {
      return;
    }

    const response = await fetch(`/api/records/users/${id}`, { method: "DELETE" });
    if (response.ok) {
      await loadUsers();
    }
  };

  const saveUser = async () => {
    const cells = [form.fullName, form.email, form.role, form.gender, form.address, "actions:user"];
    const url = form.id ? `/api/records/users/${form.id}` : "/api/records/users";
    const method = form.id ? "PATCH" : "POST";

    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cells }),
    });

    if (response.ok) {
      setMode("list");
      await loadUsers();
    }
  };

  if (mode === "edit") {
    return (
      <section className="space-y-4">
        <div>
          <h1 className="text-3xl font-semibold text-[var(--foreground)]">User Edit</h1>
          <p className="text-sm text-[var(--text-muted)]">Manage your User</p>
        </div>

        <Panel className="p-4">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--foreground)]">
              Full Name*
              <div className="input-shell"><input value={form.fullName} onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))} /></div>
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--foreground)]">
              Email*
              <div className="input-shell"><input value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} /></div>
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--foreground)]">
              Address
              <div className="input-shell"><input value={form.address} onChange={(event) => setForm((prev) => ({ ...prev, address: event.target.value }))} placeholder="Enter Address" /></div>
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--foreground)]">
              Gender
              <div className="input-shell">
                <select value={form.gender} onChange={(event) => setForm((prev) => ({ ...prev, gender: event.target.value }))}>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </label>
            <label className="flex flex-col gap-2 text-sm font-semibold text-[var(--foreground)]">
              Role
              <div className="input-shell">
                <select value={form.role} onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}>
                  <option>Admin</option>
                  <option>User</option>
                </select>
              </div>
            </label>
          </div>

          <div className="mt-8">
            <h2 className="text-3xl font-semibold text-[var(--foreground)]">Permissions</h2>
            <div className="mt-3 overflow-x-auto rounded-md border border-[var(--line)]">
              <table className="table-grid min-w-[1000px]">
                <thead>
                  <tr>
                    <th>Entity</th>
                    {permissionColumns.map((column) => <th key={column}>{column}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {permissionEntities.map((entity) => (
                    <tr key={entity}>
                      <td>{entity}</td>
                      {permissionColumns.map((column) => {
                        const permissionKey = `${entity}:${column.toLowerCase()}`;
                        return (
                          <td key={permissionKey}>
                            <input
                              type="checkbox"
                              checked={Boolean(permissions[permissionKey])}
                              onChange={(event) => setPermissions((prev) => ({ ...prev, [permissionKey]: event.target.checked }))}
                            />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex items-center justify-between border-t border-[var(--line)] px-4 py-2 text-sm text-[var(--text-muted)]">
                <div className="flex gap-2"><button type="button">|&lt;</button><button type="button">&lt;</button></div>
                <div className="flex gap-2"><button type="button">1</button><button type="button">2</button><button type="button">3</button><button type="button">4</button></div>
                <div className="flex gap-2"><button type="button">&gt;</button><button type="button">&gt;|</button></div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <ActionButton variant="secondary" onClick={() => setMode("list")}>Cancel</ActionButton>
            <ActionButton onClick={() => void saveUser()}>Save</ActionButton>
          </div>
        </Panel>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-3xl font-semibold text-[var(--foreground)]">User List</h1>
        <p className="text-sm text-[var(--text-muted)]">Manage your User</p>
      </div>

      <Panel className="p-4">
        <div className="mb-4 flex items-center justify-end">
          <ActionButton onClick={openAdd}><span className="text-lg leading-none">+</span><span>Add</span></ActionButton>
        </div>
        <div className="max-w-[240px]">
          <div className="input-shell">
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search" />
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="table-grid user-list-table min-w-[1000px]">
            <thead>
              <tr>
                <th>Full Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Gender</th>
                <th>Address</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => (
                <tr key={row.id}>
                  <td>{row.cells[0] ?? ""}</td>
                  <td>{row.cells[1] ?? ""}</td>
                  <td>{row.cells[2] ?? ""}</td>
                  <td>{row.cells[3] ?? ""}</td>
                  <td>{row.cells[4] ?? ""}</td>
                  <td>
                    <div className="flex items-center gap-3 text-[var(--text-muted)]">
                      <button type="button" onClick={() => openEdit(row)}><Icon icon="key" /></button>
                      <button type="button" onClick={() => openEdit(row)}><Icon icon="edit" /></button>
                      <button type="button" className="text-[#ef4d8d]" onClick={() => void deleteUser(row.id)}><Icon icon="trash" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredRows.length && !loading ? (
                <tr><td colSpan={6} className="py-10 text-center text-sm text-[var(--text-muted)]">No users found.</td></tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="mt-4">
          <button type="button" className="inline-flex h-10 min-w-10 items-center justify-center rounded-md border border-[var(--accent)] bg-white px-3 text-sm font-semibold text-[var(--accent)]">1</button>
        </div>

        {error ? <p className="mt-2 text-sm text-[#dc2d73]">{error}</p> : null}
      </Panel>
    </section>
  );
}
