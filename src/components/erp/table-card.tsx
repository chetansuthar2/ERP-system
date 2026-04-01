import { useCallback, useDeferredValue, useEffect, useMemo, useState, type ReactNode } from "react";
import { type TableConfig } from "@/components/transport-erp-data";
import { Icon } from "@/components/erp/icon";
import { Panel, StatusChip } from "@/components/erp/primitives";

type TableRow = {
  id: string;
  cells: string[];
};

type EditorState = {
  mode: "create" | "edit";
  id?: string;
  cells: string[];
} | null;

type CellActions = {
  onPermission?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
};

function isSerialColumn(column: string) {
  const normalized = column.toLowerCase();
  return normalized === "s.no" || normalized === "sno";
}

function isActionColumn(column: string) {
  const normalized = column.toLowerCase();
  return normalized === "action" || normalized === "actions";
}

function renderCell(value: string, actions?: CellActions, compact = false) {
  if (value.startsWith("badge:")) {
    return <StatusChip value={value.replace("badge:", "")} />;
  }

  if (value.startsWith("actions:user")) {
    return (
      <div className="flex items-center gap-3 text-[var(--text-muted)]">
        <button type="button" aria-label="Permission" title="Permission" onClick={actions?.onPermission} className="hover:text-[var(--info)]">
          <Icon icon="key" />
        </button>
        <button type="button" aria-label="Edit" title="Edit" onClick={actions?.onEdit} className="hover:text-[var(--info)]">
          <Icon icon="edit" />
        </button>
        <button type="button" aria-label="Delete" title="Delete" onClick={actions?.onDelete} className="text-[#ef4d8d] hover:text-[#dc2d73]">
          <Icon icon="trash" />
        </button>
      </div>
    );
  }

  if (value.startsWith("toggle:")) {
    return (
      <button
        type="button"
        onClick={actions?.onEdit}
        className={`relative inline-flex h-7 w-12 rounded-full transition ${value.endsWith("on") ? "bg-[var(--info)]" : "bg-[var(--line)]"}`}
        aria-label="Toggle active state"
      >
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${value.endsWith("on") ? "left-6" : "left-1"}`} />
      </button>
    );
  }

  return <span className={compact ? "text-[15px] text-[var(--foreground)]" : "text-sm text-[var(--foreground)]"}>{value}</span>;
}

function buildRows(table: TableConfig): TableRow[] {
  return table.rows.map((cells, index) => ({
    id: `static-${index}`,
    cells: [...cells],
  }));
}

export function TableCard({
  title,
  description,
  table,
  primaryAction,
  collectionId,
}: {
  title: string;
  description: string;
  table: TableConfig;
  primaryAction?: ReactNode;
  collectionId?: string;
}) {
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<TableRow[]>([]);
  const [loading, setLoading] = useState(Boolean(collectionId));
  const [error, setError] = useState<string | null>(null);
  const [editor, setEditor] = useState<EditorState>(null);
  const deferredQuery = useDeferredValue(query);

  const isUsersList = title === "User List";
  const hasStoredActionColumn = table.columns.some(isActionColumn);
  const showCrudColumn = Boolean(collectionId) && !hasStoredActionColumn;
  const displayColumns = showCrudColumn ? [...table.columns, "Actions"] : table.columns;
  const footerText = collectionId ? (rows.length > 0 ? `Total ${rows.length} items` : "") : table.footer;

  const loadRows = useCallback(async () => {
    if (!collectionId) {
      setRows(buildRows(table));
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/records/${collectionId}`, { cache: "no-store" });
      if (!response.ok) {
        throw new Error(`Failed to load ${collectionId}`);
      }

      const data = (await response.json()) as { items?: Array<{ id: string; cells: string[] }> };
      const liveRows = (data.items ?? []).map((item) => ({ id: item.id, cells: [...item.cells] }));
      setRows(liveRows);
    } catch (loadErr) {
      setError(loadErr instanceof Error ? loadErr.message : "Failed to load records");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [collectionId, table]);

  useEffect(() => {
    void loadRows();
  }, [loadRows]);

  const visibleRows = useMemo(
    () =>
      rows
        .map((row, index) => {
          const nextCells = [...row.cells];
          if (table.columns[0] && isSerialColumn(table.columns[0])) {
            nextCells[0] = String(index + 1);
          }
          return { ...row, cells: nextCells };
        })
        .filter((row) => row.cells.join(" ").toLowerCase().includes(deferredQuery.toLowerCase())),
    [rows, table.columns, deferredQuery],
  );

  const openCreate = () => {
    if (!collectionId) {
      return;
    }

    const nextSerial = String(rows.length + 1);
    const cells = table.columns.map((column) => {
      if (isSerialColumn(column)) {
        return nextSerial;
      }
      if (isActionColumn(column)) {
        return "actions:user";
      }
      return "";
    });

    setEditor({ mode: "create", cells });
  };

  const openEdit = (row: TableRow) => {
    setEditor({ mode: "edit", id: row.id, cells: [...row.cells] });
  };

  const setEditorCell = (cellIndex: number, value: string) => {
    setEditor((current) => {
      if (!current) {
        return current;
      }
      const next = [...current.cells];
      next[cellIndex] = value;
      return { ...current, cells: next };
    });
  };

  const persist = async (mode: "create" | "edit", id: string | undefined, cells: string[]) => {
    if (!collectionId) {
      return;
    }

    const method = mode === "create" ? "POST" : "PATCH";
    const url = mode === "create" ? `/api/records/${collectionId}` : `/api/records/${collectionId}/${id}`;

    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cells }),
    });

    if (!response.ok) {
      throw new Error("Unable to save record");
    }
  };

  const saveEditor = async () => {
    if (!editor || !collectionId) {
      return;
    }

    try {
      await persist(editor.mode, editor.id, editor.cells);
      setEditor(null);
      await loadRows();
    } catch (saveErr) {
      setError(saveErr instanceof Error ? saveErr.message : "Unable to save record");
    }
  };

  const deleteRow = async (row: TableRow) => {
    if (!collectionId) {
      return;
    }

    if (!window.confirm(`Delete ${title} row?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/records/${collectionId}/${row.id}`, { method: "DELETE" });
      if (!response.ok) {
        throw new Error("Unable to delete record");
      }
      await loadRows();
    } catch (deleteErr) {
      setError(deleteErr instanceof Error ? deleteErr.message : "Unable to delete record");
    }
  };

  const toggleRowCell = async (row: TableRow, cellIndex: number) => {
    const nextCells = [...row.cells];
    const current = nextCells[cellIndex] ?? "toggle:off";
    nextCells[cellIndex] = current.endsWith("on") ? "toggle:off" : "toggle:on";

    setRows((currentRows) => currentRows.map((item) => (item.id === row.id ? { ...item, cells: nextCells } : item)));

    if (collectionId) {
      try {
        await persist("edit", row.id, nextCells);
      } catch {
        await loadRows();
      }
    }
  };

  return (
    <Panel className="overflow-hidden">
      <div className="border-b border-[var(--line)] px-4 py-4">
        <div className="mb-4">
          <h3 className="text-3xl font-semibold text-[var(--foreground)]">{title}</h3>
          {description ? <p className="mt-1 text-sm text-[var(--text-muted)]">{description}</p> : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex w-full max-w-md items-center gap-2">
            <div className="input-shell flex-1">
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={table.searchPlaceholder ?? "Search"} />
            </div>
            <button type="button" className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-5 py-2 text-sm font-bold text-white transition hover:opacity-90">
              Search
            </button>
          </div>

          {collectionId ? (
            <button type="button" onClick={openCreate} className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white transition hover:opacity-90">
              <span className="text-base leading-none">+</span>
              <span>Add</span>
            </button>
          ) : (
            primaryAction
          )}
        </div>

        {error ? <p className="mt-3 text-sm text-[#dc2d73]">{error}</p> : null}
        {loading ? <p className="mt-3 text-sm text-[var(--text-muted)]">Loading records...</p> : null}
      </div>

      <div className="overflow-x-auto">
        <table className={`table-grid min-w-[900px] ${isUsersList ? "user-list-table" : ""}`}>
          <thead>
            <tr>
              {displayColumns.map((column) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.length ? (
              visibleRows.map((row) => (
                <tr key={row.id}>
                  {row.cells.map((cell, cellIndex) => (
                    <td key={`${row.id}-${cellIndex}`}>
                      {renderCell(
                        cell,
                        {
                          onEdit: cell.startsWith("toggle:") ? () => void toggleRowCell(row, cellIndex) : () => openEdit(row),
                          onDelete: () => void deleteRow(row),
                        },
                        isUsersList,
                      )}
                    </td>
                  ))}
                  {showCrudColumn ? (
                    <td>
                      <div className="flex items-center justify-end gap-3 text-[var(--text-muted)]">
                        <button type="button" aria-label="Edit" title="Edit" onClick={() => openEdit(row)} className="hover:text-[var(--info)]">
                          <Icon icon="edit" />
                        </button>
                        <button type="button" aria-label="Delete" title="Delete" onClick={() => void deleteRow(row)} className="text-[#ef4d8d] hover:text-[#dc2d73]">
                          <Icon icon="trash" />
                        </button>
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={displayColumns.length} className="py-8 text-center text-sm text-[var(--text-muted)]">
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {footerText ? <div className="border-t border-[var(--line)] px-5 py-4 text-sm text-[var(--text-muted)]">{footerText}</div> : null}

      {editor ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 px-4">
          <div className="w-full max-w-4xl rounded-2xl border border-[var(--line)] bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-bold text-[var(--foreground)]">{editor.mode === "create" ? "Add Record" : "Edit Record"}</h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{title}</p>
              </div>
              <button type="button" onClick={() => setEditor(null)} className="rounded-md border border-[var(--line)] px-3 py-2 text-sm font-semibold text-[var(--foreground)]">
                Close
              </button>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {table.columns.map((column, index) => {
                if (isSerialColumn(column) || isActionColumn(column)) {
                  return (
                    <div key={column} className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--text-muted)]">
                      {column} is managed automatically.
                    </div>
                  );
                }

                const value = editor.cells[index] ?? "";
                const isToggle = value.startsWith("toggle:");

                return (
                  <label key={column} className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-[var(--foreground)]">{column}</span>
                    {isToggle ? (
                      <div className="input-shell">
                        <select value={value} onChange={(event) => setEditorCell(index, event.target.value)}>
                          <option value="toggle:on">Active</option>
                          <option value="toggle:off">Inactive</option>
                        </select>
                      </div>
                    ) : (
                      <div className="input-shell">
                        <input value={value} onChange={(event) => setEditorCell(index, event.target.value)} />
                      </div>
                    )}
                  </label>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button type="button" onClick={() => setEditor(null)} className="inline-flex items-center justify-center rounded-md border border-[var(--line)] bg-white px-4 py-2 text-sm font-bold text-[var(--foreground)]">
                Cancel
              </button>
              <button type="button" onClick={() => void saveEditor()} className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-bold text-white">
                Save
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </Panel>
  );
}
