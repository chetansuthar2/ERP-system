import { type ReactNode, useState } from "react";
import {
  type FormFieldConfig,
  type FormSectionConfig,
  type IconName,
  type Metric,
} from "@/components/transport-erp-data";
import { Icon } from "@/components/erp/icon";
import { labelize } from "@/components/erp/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-widest text-(--text-muted)">{eyebrow}</p> : null}
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground">{title}</h1>
        {description ? <p className="mt-1 max-w-3xl text-sm text-(--text-muted)">{description}</p> : null}
      </div>
      {actions}
    </div>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`panel ${className}`}>{children}</div>;
}

export function HeaderPill({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="panel-soft rounded-md px-4 py-2 text-sm font-semibold text-foreground">
      {label}
    </button>
  );
}

export function TabBar({
  items,
  active,
  onChange,
}: {
  items: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onChange(item.id)}
          className={`rounded-md px-3 py-2 text-sm font-bold transition ${
            active === item.id
              ? "bg-(--accent) text-white"
              : "border border-(--line) bg-white text-foreground"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function TabStack({ active, onChange }: { active: string; onChange: (id: string) => void }) {
  return (
    <div className="space-y-2">
      {[
        "company",
        "currencies",
        "tax-rates",
        "payment-type",
        "invoice-settings",
        "financial-year",
        "dropdown-values",
        "service-tasks",
      ].map((id) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
            active === id
              ? "bg-(--accent-soft) text-(--accent-strong)"
              : "text-(--text-muted) hover:bg-(--surface-soft)"
          }`}
        >
          {labelize(id)}
        </button>
      ))}
    </div>
  );
}

export function ActionButton({
  children,
  onClick,
  variant = "primary",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2 text-sm font-bold transition ${
        variant === "primary"
          ? "bg-(--accent) text-white"
          : "border border-(--line) bg-white text-foreground"
      }`}
    >
      {children}
    </button>
  );
}

export function IconButton({
  icon,
  label,
  onClick,
}: {
  icon: IconName;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-(--line) bg-white text-(--text-muted)"
    >
      <Icon icon={icon} />
    </button>
  );
}

export function StatusChip({ value }: { value: string }) {
  const tone = value.toLowerCase().includes("paid") ||
    value.toLowerCase().includes("current") ||
    value.toLowerCase().includes("completed")
    ? "success"
    : value.toLowerCase().includes("partial")
      ? "warning"
      : value.toLowerCase().includes("pending") ||
          value.toLowerCase().includes("invoice") ||
          value.toLowerCase().includes("booked")
        ? "info"
        : value.toLowerCase().includes("overdue") ||
            value.toLowerCase().includes("unpaid") ||
            value.toLowerCase().includes("cancelled")
          ? "danger"
          : "neutral";

  return <span className={`status-pill ${tone}`}>{value}</span>;
}

export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {metrics.map((metric) => (
        <div key={metric.label} className="panel p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-(--text-muted)">{metric.label}</p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground">{metric.value}</p>
              <p className="mt-1 text-xs text-(--text-muted)">{metric.note}</p>
            </div>
            <div
              className={`rounded-md p-2.5 ${
                metric.tone === "success"
                  ? "bg-green-50 text-green-600"
                  : metric.tone === "warning"
                    ? "bg-amber-50 text-amber-600"
                    : metric.tone === "info"
                      ? "bg-blue-50 text-blue-600"
                      : metric.tone === "accent"
                        ? "bg-(--accent-soft) text-(--accent)"
                        : "bg-(--surface-soft) text-(--text-muted)"
              }`}
            >
              <Icon icon={metric.icon} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Field({ field }: { field: FormFieldConfig }) {
  return <FieldBase field={field} />;
}

export function FieldBase({
  field,
  value,
  onChange,
}: {
  field: FormFieldConfig;
  value?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <label
      className={`${
        field.span === "full"
          ? "md:col-span-2 xl:col-span-3"
          : field.span === "wide"
            ? "xl:col-span-2"
            : ""
      } flex flex-col gap-2`}
    >
      <span className="text-sm font-semibold text-foreground">
        {field.label}
        {field.required ? <span className="text-(--accent)"> *</span> : null}
      </span>

      {field.type === "textarea" ? (
        <div className="input-shell min-h-30 items-start">
          <textarea
            value={value ?? field.value ?? ""}
            onChange={(event) => onChange?.(event.target.value)}
            placeholder={field.placeholder}
          />
        </div>
      ) : field.type === "select" ? (
        <div className="input-shell">
          <select value={value ?? field.value ?? ""} onChange={(event) => onChange?.(event.target.value)}>
            <option value="">{field.placeholder ?? field.value ?? `Choose ${field.label}`}</option>
            {(field.options ?? []).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      ) : field.type === "toggle" ? (
        <div className="flex min-h-12 items-center rounded-2xl border border-(--line) bg-white px-4">
          <button
            type="button"
            onClick={() => onChange?.(value === "off" ? "on" : "off")}
            className={`inline-flex h-8 w-14 rounded-full transition ${value === "off" ? "bg-(--line)" : "bg-(--info)"}`}
          >
            <span className={`mt-1 h-6 w-6 rounded-full bg-white shadow transition ${value === "off" ? "ml-1" : "ml-7"}`} />
          </button>
        </div>
      ) : (
        <div className="input-shell">
          <input value={value ?? field.value ?? ""} onChange={(event) => onChange?.(event.target.value)} placeholder={field.placeholder} type="text" />
        </div>
      )}
    </label>
  );
}

export function FormFields({
  sections,
  values,
  onChange,
}: {
  sections: FormSectionConfig[];
  values?: Record<string, string>;
  onChange?: (label: string, value: string) => void;
}) {
  return (
    <div className="space-y-8">
      {sections.map((section) => (
        <div key={section.title ?? "section"} className="space-y-4">
          {section.title ? (
            <div>
              <h4 className="text-lg font-bold text-foreground">{section.title}</h4>
              {section.description ? <p className="mt-1 text-sm text-(--text-muted)">{section.description}</p> : null}
            </div>
          ) : null}
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {section.fields.map((field) => (
              <FieldBase
                key={field.label}
                field={field}
                value={values?.[field.label]}
                onChange={(value) => onChange?.(field.label, value)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function FormCard({
  title,
  description,
  sections,
  aside,
  onCancel,
  onSave,
  collectionId,
}: {
  title: string;
  description: string;
  sections: FormSectionConfig[];
  aside?: [string, string][];
  onCancel: () => void;
  onSave: () => void;
  collectionId?: string;
}) {
  const initialValues = Object.fromEntries(
    sections.flatMap((section) =>
      section.fields.map((field) => [field.label, field.value ?? (field.type === "toggle" ? "on" : "")]),
    ),
  );

  const [values, setValues] = useState<Record<string, string>>(initialValues);

  const handleSave = async () => {
    if (collectionId) {
      await fetch(`/api/forms/${collectionId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          values,
        }),
      });
    }

    onSave();
  };

  return (
    <div className={`grid gap-6 ${aside ? "xl:grid-cols-[minmax(0,1.35fr)_320px]" : ""}`}>
      <Panel className="p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--text-muted)">Form Workspace</p>
          <h3 className="mt-2 text-2xl font-bold text-foreground">{title}</h3>
          <p className="mt-2 text-sm text-(--text-muted)">{description}</p>
        </div>
        <div className="mt-6">
          <FormFields
            sections={sections}
            values={values}
            onChange={(label, value) => setValues((current) => ({ ...current, [label]: value }))}
          />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ActionButton variant="secondary" onClick={onCancel}>Cancel</ActionButton>
          <ActionButton onClick={() => void handleSave()}>Save</ActionButton>
        </div>
      </Panel>

      {aside ? (
        <Panel className="p-5">
          <p className="text-lg font-bold text-foreground">Summary</p>
          <div className="mt-5 space-y-4">
            {aside.map(([label, value]) => (
              <div key={label} className="flex items-center justify-between text-sm">
                <span className="text-(--text-muted)">{label}</span>
                <span className="font-semibold text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </Panel>
      ) : null}
    </div>
  );
}