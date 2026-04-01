import { type Dispatch, type SetStateAction } from "react";
import { workspaceConfigs } from "@/components/transport-erp-data";
import {
  ActionButton,
  FormFields,
  PageHeader,
  Panel,
  StatusChip,
  TabBar,
  TabStack,
} from "@/components/erp/primitives";
import { LiveMetricGrid } from "@/components/erp/live-metric-grid";
import { TableCard } from "@/components/erp/table-card";

const scheduleMonth = [
  ["31", "LR198"], ["1", ""], ["2", "LR392\nLR393"], ["3", "LR413\nLR414"], ["4", "LR418\nLR419"], ["5", "LR421\nLR422"], ["6", ""],
  ["7", ""], ["8", "LR432\nLR427\nLR428"], ["9", "LR433\nLR434"], ["10", "LR439\nLR440"], ["11", ""], ["12", ""], ["13", ""],
];

const reportCards = {
  transport: ["Vehicle Statement", "Driver Statement", "Vehicle Profit/Loss", "Vehicle Maintenance Statement"],
  finance: ["Single Customer Statement", "Customers Balance Statement", "Single Supplier Statement", "Suppliers Balance Statement", "Cash Book", "Bank Book", "Ledger Report", "Trial Balance"],
};

export function DashboardPage() {
  return (
    <section className="space-y-4">
      <PageHeader eyebrow="" title="Dashboard" description="" />
      <LiveMetricGrid collectionId="dashboard" />
      <TableCard
        title="Pending Payments"
        description=""
        table={workspaceConfigs.bookings.table}
        collectionId="bookings"
      />
    </section>
  );
}

export function SchedulePage({
  tabs,
  setTabs,
}: {
  tabs: Record<string, string>;
  setTabs: Dispatch<SetStateAction<Record<string, string>>>;
}) {
  return (
    <section className="space-y-4">
      <PageHeader
        eyebrow="Operations"
        title="Booking Schedule"
        description="Month, planner, and year views for active transport jobs and dispatch load."
        actions={
          <TabBar
            items={[{ id: "month", label: "Month" }, { id: "planner", label: "Planner" }, { id: "year", label: "Year" }]}
            active={tabs["booking-schedule"]}
            onChange={(id) => setTabs((prev) => ({ ...prev, "booking-schedule": id }))}
          />
        }
      />
      {tabs["booking-schedule"] === "month" ? (
        <Panel className="overflow-hidden p-5">
          <div className="mb-4 text-center text-2xl font-black text-[var(--foreground)]">September 2025</div>
          <div className="grid grid-cols-7 gap-3">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="rounded-2xl bg-[var(--surface-soft)] px-3 py-2 text-center text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">{day}</div>
            ))}
            {scheduleMonth.map(([day, events]) => (
              <div key={day} className="min-h-[150px] rounded-3xl border border-[var(--line)] bg-white p-3">
                <div className="text-sm font-bold text-[var(--foreground)]">{day}</div>
                <div className="mt-3 space-y-2">
                  {events ? (
                    events.split("\n").map((item) => (
                      <div key={item} className="rounded-2xl bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-white">{item}</div>
                    ))
                  ) : (
                    <div className="rounded-2xl border border-dashed border-[var(--line)] px-3 py-6 text-center text-xs text-[var(--text-muted)]">No dispatches</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      ) : (
        <Panel className="p-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {["15 Sep", "16 Sep", "17 Sep"].map((day, index) => (
              <div key={day} className="panel-soft p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)]">
                  {index === 0 ? "Monday" : index === 1 ? "Tuesday" : "Wednesday"}
                </p>
                <h3 className="mt-2 text-xl font-bold text-[var(--foreground)]">{day}</h3>
                <div className="mt-4 space-y-3">
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between"><p className="font-semibold">LR44{index + 4}</p><StatusChip value={index === 1 ? "Completed" : "Booked"} /></div>
                    <p className="mt-2 text-sm text-[var(--text-muted)]">Aditya Enterprises • AP12 JK 8796</p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between"><p className="font-semibold">LR47{index + 1}</p><StatusChip value="Pending Invoice" /></div>
                    <p className="mt-2 text-sm text-[var(--text-muted)]">Tiger • Reg1</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      )}
    </section>
  );
}

export function ReportsPage({
  tabs,
  setTabs,
}: {
  tabs: Record<string, string>;
  setTabs: Dispatch<SetStateAction<Record<string, string>>>;
}) {
  const group = tabs.reports as "transport" | "finance";

  return (
    <section className="space-y-4">
      <PageHeader
        eyebrow="Reporting"
        title="Reports Center"
        description="Transport and finance statements collected in one reusable reporting hub."
        actions={
          <TabBar
            items={[{ id: "transport", label: "Transport" }, { id: "finance", label: "Finance" }]}
            active={group}
            onChange={(id) => setTabs((prev) => ({ ...prev, reports: id }))}
          />
        }
      />
      <div className="grid gap-4 xl:grid-cols-4">
        {reportCards[group].map((card) => (
          <div key={card} className="panel p-5">
            <p className="text-lg font-bold text-[var(--foreground)]">{card}</p>
            <p className="mt-2 text-sm text-[var(--text-muted)]">Preview filters and export actions can be connected here.</p>
          </div>
        ))}
      </div>
      <TableCard
        title={group === "transport" ? "Vehicle Statement Preview" : "Finance Snapshot"}
        description={group === "transport" ? "Trip, customer, and amount statement for the selected vehicle." : "Ledger-style overview for customer, supplier, and cash-book reporting."}
        table={{
          title: "",
          description: "",
          columns: group === "transport"
            ? ["Booking No", "Invoice No", "Date", "Amount", "Driver Name", "Customer Name", "Pickup", "Dropoff"]
            : ["Date", "Ledger", "Narration", "Debit", "Credit", "Balance"],
          rows: group === "transport"
            ? [["LR504", "INV211", "18/09/2025", "8,900", "Sanjay", "11 Rec Test", "Hyderabad", "Beeramguda"], ["LR499", "INV208", "17/09/2025", "2,000", "Samath", "Lion", "Miyapur", "Secunderabad"]]
            : [["01/09/2025", "Customer Ledger", "Invoice INV211", "8,900", "-", "53,200 Cr"], ["05/09/2025", "Cash Book", "Receipt REC442", "-", "1,02,375", "1,55,575 Cr"]],
          footer: "Preview data",
        }}
      />
    </section>
  );
}

export function VehicleMaintenancePage({
  tabs,
  setTabs,
}: {
  tabs: Record<string, string>;
  setTabs: Dispatch<SetStateAction<Record<string, string>>>;
}) {
  const mode = tabs["vehicle-maintenance"];

  return (
    <section className="space-y-4">
      <PageHeader
        eyebrow=""
        title="Vehicle Maintenance"
        description=""
        actions={
          <TabBar
            items={[{ id: "reminders", label: "Service Reminders" }, { id: "history", label: "Service History" }]}
            active={mode}
            onChange={(id) => setTabs((prev) => ({ ...prev, "vehicle-maintenance": id }))}
          />
        }
      />
      <TableCard
        title={mode === "reminders" ? "Maintenance Reminder List" : "Vehicle Service History"}
        description=""
        table={{
          title: "",
          description: "",
          columns: mode === "reminders"
            ? ["S.No", "Vehicle", "Service Task", "Next Due", "Frequency", "Status", "Vehicle Service"]
            : ["S.No", "Service No", "Vehicle", "Service Date", "Service", "Service Tasks", "Odometer", "Net Total"],
          rows: mode === "reminders"
            ? [["1", "VSHTest", "Brake Inspection", "01/15/2026", "Every 5 Month(s)", "badge:Overdue", "Every 5000 KM"], ["2", "VSHTest", "Engine Tune-Up", "07/22/2025", "Every 1 Month(s)", "badge:Overdue", "Every Day"]]
            : [["1", "VS71", "AP09 JU5678", "18/09/2025", "Every 5000 KM", "Engine Oil Change", "1,000", "3,150"], ["2", "VS70", "reg1", "17/09/2025", "Air Filter Change", "Oil Filter Change", "560", "15,022"]],
          footer: "Preview data",
        }}
        collectionId="vehicle-maintenance"
      />
    </section>
  );
}

export function DocumentTrackingPage({
  tabs,
  setTabs,
}: {
  tabs: Record<string, string>;
  setTabs: Dispatch<SetStateAction<Record<string, string>>>;
}) {
  const mode = tabs["document-tracking"];

  return (
    <section className="space-y-4">
      <PageHeader
        eyebrow=""
        title="Document Tracking"
        description=""
        actions={
          <TabBar
            items={[{ id: "vehicle", label: "Vehicle" }, { id: "employee", label: "Employee" }]}
            active={mode}
            onChange={(id) => setTabs((prev) => ({ ...prev, "document-tracking": id }))}
          />
        }
      />
      <TableCard
        title={mode === "vehicle" ? "Vehicle Document Register" : "Employee Document Register"}
        description=""
        table={{
          title: "",
          description: "",
          columns: mode === "vehicle"
            ? ["S.No", "Document Type", "Vehicle", "Number", "Issued Date", "Expiration Date", "Next Reminder Date", "Status", "Attachment"]
            : ["S.No", "Document Type", "Employee", "Number", "Issued Date", "Expiration Date", "Next Reminder Date", "Status"],
          rows: mode === "vehicle"
            ? [["1", "Pollution", "123456789", "4569032", "11/12/2024", "12/08/2025", "14/05/2025", "badge:Overdue", "-"], ["2", "Insurance", "AP45TH7890", "RENEWED2025", "16/07/2025", "16/07/2026", "17/11/2025", "badge:Current", "vehicle_1234_01_08.jpg"]]
            : [["1", "Driving License", "Sulochana", "LOJ8790-12", "08/10/2020", "09/10/2024", "11/07/2024", "badge:Overdue"], ["2", "Aadhar", "Akira", "123123123", "13/08/2025", "-", "07/11/2025", "badge:Current"]],
          footer: "Preview data",
        }}
        collectionId="document-tracking"
      />
    </section>
  );
}

export function FuelTrackingPage() {
  return (
    <section className="space-y-4">
      <PageHeader eyebrow="" title="Fuel Tracking" description="" />
      <LiveMetricGrid collectionId="fuel-tracking" />
      <TableCard
        title="Fuel Tracking List"
        description=""
        table={{
          title: "",
          description: "",
          columns: ["S.No", "Date", "Transaction No", "Vehicle", "Filled By", "Fuel Station", "Fuel Type", "Amount"],
          rows: [["1", "12/09/2025", "FT89", "AP5678XBB", "-", "-", "-", "2,700"], ["2", "13/09/2025", "FT87", "AP09 JU5678", "-", "Giyan", "-", "1,600"], ["3", "12/09/2025", "FT86", "mub100", "sanjay", "Bhargav", "Diesel", "90"]],
          footer: "Page 1 of 5 (48 items)",
        }}
        collectionId="fuel-tracking"
      />
    </section>
  );
}

export function SettingsPage({
  tabs,
  setTabs,
}: {
  tabs: Record<string, string>;
  setTabs: Dispatch<SetStateAction<Record<string, string>>>;
}) {
  return (
    <section className="space-y-4">
      <PageHeader eyebrow="" title="Settings" description="" />
      <div className="grid gap-4 xl:grid-cols-[220px_minmax(0,1fr)]">
        <Panel className="p-3">
          <TabStack active={tabs.settings} onChange={(id) => setTabs((prev) => ({ ...prev, settings: id }))} />
        </Panel>
        <Panel className="p-4">
          <FormFields
            sections={[
              {
                title: "Company",
                fields: [
                  { label: "Company Name", value: "NShine Transport" },
                  { label: "Address", value: "Hyderabad" },
                  { label: "Phone", value: "9866467869" },
                  { label: "Email", value: "transport@gmail.com" },
                  { label: "Currency", type: "select", value: "INR", options: ["INR", "USD"] },
                  { label: "Round Off", type: "toggle" },
                  { label: "State", type: "select", value: "Telangana", options: ["Telangana", "Maharashtra"] },
                  { label: "Country", type: "select", value: "India", options: ["India", "UAE"] },
                  {
                    label: "Terms and Conditions",
                    type: "textarea",
                    value: "1. Goods once sold will not be taken back or exchanged.\n2. All disputes are subject to Hyderabad jurisdiction only.",
                    span: "full",
                  },
                ],
              },
            ]}
          />
          <div className="mt-4 flex justify-end"><ActionButton>Save</ActionButton></div>
        </Panel>
      </div>
    </section>
  );
}
