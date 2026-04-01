import { getMongoDb } from "@/lib/mongodb";
import { simpleTables } from "@/components/erp/simple-tables";
import { usersTable } from "@/components/erp/users-data";
import { workspaceConfigs } from "@/components/transport-erp-data";

type Metric = {
  label: string;
  value: string;
  note: string;
  tone?: "accent" | "success" | "warning" | "info" | "neutral";
};

type CollectionName = string;

function parseNumber(value: string) {
  const numeric = value.replace(/[^0-9.-]/g, "");
  const parsed = Number(numeric);
  return Number.isFinite(parsed) ? parsed : 0;
}

function countToggleOn(rows: string[][], columnIndex: number) {
  return rows.filter((row) => row[columnIndex]?.endsWith("on")).length;
}

function sumColumn(rows: string[][], columnIndex: number) {
  return rows.reduce((total, row) => total + parseNumber(row[columnIndex] ?? "0"), 0);
}

function findColumnIndex(columns: string[], pattern: RegExp) {
  return columns.findIndex((column) => pattern.test(column.toLowerCase()));
}

function formatAmount(value: number) {
  return value.toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

function resolveTableConfig(collectionName: CollectionName) {
  if (collectionName === "users") {
    return usersTable;
  }

  if (collectionName in workspaceConfigs) {
    return workspaceConfigs[collectionName].table;
  }

  if (collectionName in simpleTables) {
    return simpleTables[collectionName];
  }

  return null;
}

async function readRows(collectionName: CollectionName) {
  const db = await getMongoDb();
  const docs = await db.collection(collectionName).find({}).sort({ createdAt: 1, _id: 1 }).toArray();
  return docs
    .map((doc) => (Array.isArray(doc.cells) ? doc.cells.map((cell: unknown) => String(cell ?? "")) : []))
    .filter((cells) => cells.length > 0);
}

function buildMetrics(collectionName: CollectionName, columns: string[], rows: string[][]): Metric[] {
  if (collectionName === "dashboard") {
    return [
      { label: "Total Bookings", value: String(rows.length), note: "Live bookings saved in MongoDB", tone: "accent" },
      { label: "Booking Amount", value: formatAmount(sumColumn(rows, findColumnIndex(columns, /booking amount|amount/))), note: "Sum of booking amounts", tone: "info" },
      { label: "Total Invoices", value: "0", note: "Loaded from invoice collections", tone: "neutral" },
      { label: "Payments Received", value: "0", note: "Loaded from payment collections", tone: "success" },
      { label: "Active Vehicles", value: "0", note: "Loaded from vehicle collection", tone: "warning" },
      { label: "Active Drivers", value: "0", note: "Loaded from driver collection", tone: "info" },
      { label: "Total Customers", value: "0", note: "Loaded from customer collection", tone: "neutral" },
    ];
  }

  const activeIndex = findColumnIndex(columns, /is active/);
  const amountIndex = findColumnIndex(columns, /amount|balance|total/);
  const paymentIndex = findColumnIndex(columns, /paid amount|received amount/);
  const invoiceIndex = findColumnIndex(columns, /invoice no|receipt no|payment no|transaction no|service no|document no|voucher no/);
  const phoneIndex = findColumnIndex(columns, /phone/);
  const emailIndex = findColumnIndex(columns, /email/);
  const typeIndex = findColumnIndex(columns, /type/);

  const metrics: Metric[] = [];

  metrics.push({
    label: `Total ${collectionName.replace(/-/g, " ").replace(/\b\w/g, (match) => match.toUpperCase())}`,
    value: String(rows.length),
    note: "Rows saved in MongoDB",
    tone: "accent",
  });

  if (activeIndex >= 0) {
    const activeCount = countToggleOn(rows, activeIndex);
    metrics.push({
      label: "Active Records",
      value: String(activeCount),
      note: `Based on ${columns[activeIndex]}`,
      tone: "success",
    });
  }

  if (amountIndex >= 0) {
    metrics.push({
      label: columns[amountIndex].replace(/\*/g, "").trim() || "Amount",
      value: formatAmount(sumColumn(rows, amountIndex)),
      note: "Live amount from saved rows",
      tone: "warning",
    });
  }

  if (paymentIndex >= 0 && paymentIndex !== amountIndex) {
    metrics.push({
      label: columns[paymentIndex].replace(/\*/g, "").trim() || "Payment",
      value: formatAmount(sumColumn(rows, paymentIndex)),
      note: "Live payment total",
      tone: "info",
    });
  }

  if (invoiceIndex >= 0) {
    metrics.push({
      label: "Referenced Items",
      value: String(rows.filter((row) => row[invoiceIndex] && row[invoiceIndex] !== "-").length),
      note: `Using ${columns[invoiceIndex]}`,
      tone: "neutral",
    });
  }

  if (phoneIndex >= 0) {
    metrics.push({
      label: "Phone Filled",
      value: String(rows.filter((row) => row[phoneIndex]).length),
      note: "Records with phone saved",
      tone: "info",
    });
  }

  if (emailIndex >= 0) {
    metrics.push({
      label: "Email Filled",
      value: String(rows.filter((row) => row[emailIndex]).length),
      note: "Records with email saved",
      tone: "success",
    });
  }

  if (typeIndex >= 0) {
    metrics.push({
      label: `${columns[typeIndex]} Records`,
      value: String(rows.filter((row) => row[typeIndex]).length),
      note: "Records by type",
      tone: "warning",
    });
  }

  return metrics.slice(0, 5);
}

export async function GET(_request: Request, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;

  if (collection === "dashboard") {
    const [bookingsRows, customerInvoicesRows, supplierInvoicesRows, customerPaymentsRows, vehiclesRows, driversRows, customersRows] = await Promise.all([
      readRows("bookings"),
      readRows("customer-invoices"),
      readRows("supplier-invoices"),
      readRows("customer-payments"),
      readRows("vehicles"),
      readRows("drivers"),
      readRows("customers"),
    ]);

    const bookingsTable = resolveTableConfig("bookings");
    const summary: Metric[] = [
      { label: "Total Bookings", value: String(bookingsRows.length), note: "Live bookings saved in MongoDB", tone: "accent" },
      { label: "Booking Amount", value: formatAmount(sumColumn(bookingsRows, findColumnIndex(bookingsTable?.columns ?? [], /booking amount|amount/))), note: "Sum of booking amounts", tone: "info" },
      { label: "Total Invoices", value: String(customerInvoicesRows.length + supplierInvoicesRows.length), note: "Customer + supplier invoices", tone: "neutral" },
      { label: "Payments Received", value: formatAmount(sumColumn(customerPaymentsRows, findColumnIndex(resolveTableConfig("customer-payments")?.columns ?? [], /amount/))), note: "Live payment receipts", tone: "success" },
      { label: "Active Vehicles", value: String(countToggleOn(vehiclesRows, findColumnIndex(resolveTableConfig("vehicles")?.columns ?? [], /is active/))), note: "Vehicles marked active", tone: "warning" },
      { label: "Active Drivers", value: String(countToggleOn(driversRows, findColumnIndex(resolveTableConfig("drivers")?.columns ?? [], /is active/))), note: "Drivers marked active", tone: "info" },
      { label: "Total Customers", value: String(customersRows.length), note: "Saved customer masters", tone: "neutral" },
    ];
    return Response.json({ metrics: summary });
  }

  const table = resolveTableConfig(collection);

  if (!table) {
    return Response.json({ error: "Unknown collection" }, { status: 404 });
  }

  const rows = await readRows(collection);
  const metrics = buildMetrics(collection, table.columns, rows);

  return Response.json({ metrics });
}