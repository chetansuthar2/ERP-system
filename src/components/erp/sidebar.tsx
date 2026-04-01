import { type NavGroup } from "@/components/transport-erp-data";
import { Icon } from "@/components/erp/icon";
import { IconButton } from "@/components/erp/primitives";

export function Sidebar({
  nav,
  activeView,
  mobileOpen,
  onClose,
  onSelect,
}: {
  nav: NavGroup[];
  activeView: string;
  mobileOpen: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  return (
    <aside
      className={`sidebar-fade fixed inset-y-0 left-0 z-40 flex w-[230px] flex-col border-r border-[var(--line)] transition duration-300 lg:static lg:translate-x-0 ${
        mobileOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1.5 text-sm font-black tracking-tight text-[var(--accent-strong)]">ERP</div>
          <div>
            <p className="text-base font-black tracking-tight text-[var(--foreground)]">INSHINE ERP</p>
          </div>
        </div>

        <div className="lg:hidden">
          <IconButton icon="support" label="Close menu" onClick={onClose} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-4">
          {nav.map((group) => (
            <div key={group.title}>
              <p className="px-2 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">{group.title}</p>
              <div className="mt-1 space-y-1">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelect(item.id)}
                    className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2.5 text-left text-sm font-medium transition ${
                      activeView === item.id
                        ? "bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                        : "text-[var(--foreground)] hover:bg-[var(--surface-soft)]"
                    }`}
                  >
                    <span
                      className={`rounded-md p-2 ${
                        activeView === item.id
                          ? "bg-white text-[var(--accent)]"
                          : "bg-[var(--surface-soft)] text-[var(--text-muted)]"
                      }`}
                    >
                      <Icon icon={item.icon} />
                    </span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
