export type Role = "admin" | "client";

export type IconName =
  | "dashboard"
  | "people"
  | "booking"
  | "calendar"
  | "invoice"
  | "payment"
  | "vehicle"
  | "report"
  | "bank"
  | "settings"
  | "document"
  | "support"
  | "key"
  | "edit"
  | "trash";

export type NavGroup = {
  title: string;
  items: { id: string; label: string; icon: IconName }[];
};

export type Metric = {
  label: string;
  value: string;
  note: string;
  icon: IconName;
  tone?: "accent" | "success" | "warning" | "info" | "neutral";
};

export type FormFieldConfig = {
  label: string;
  type?: "text" | "email" | "date" | "select" | "textarea" | "toggle";
  placeholder?: string;
  value?: string;
  options?: string[];
  required?: boolean;
  span?: "wide" | "full";
};

export type FormSectionConfig = {
  title?: string;
  description?: string;
  fields: FormFieldConfig[];
};

export type TableConfig = {
  title: string;
  description: string;
  columns: string[];
  rows: string[][];
  footer?: string;
  searchPlaceholder?: string;
};

export type WorkspaceConfig = {
  id: string;
  title: string;
  subtitle: string;
  tabs: { id: string; label: string }[];
  stats?: Metric[];
  table: TableConfig;
  form: {
    title: string;
    description: string;
    sections: FormSectionConfig[];
    aside?: [string, string][];
  };
};

export const adminNav: NavGroup[] = [
  { title: "", items: [{ id: "dashboard", label: "Dashboard", icon: "dashboard" }] },
  {
    title: "People",
    items: [
      { id: "customers", label: "Customers", icon: "people" },
      { id: "suppliers", label: "Suppliers", icon: "people" },
      { id: "drivers", label: "Drivers", icon: "people" },
      { id: "employees", label: "Employees", icon: "people" },
    ],
  },
  {
    title: "Bookings",
    items: [
      { id: "bookings", label: "Bookings", icon: "booking" },
      { id: "booking-schedule", label: "Booking Schedule", icon: "calendar" },
    ],
  },
  {
    title: "Invoices",
    items: [
      { id: "customer-invoices", label: "Customer Invoice", icon: "invoice" },
      { id: "supplier-invoices", label: "Supplier Invoice", icon: "invoice" },
    ],
  },
  {
    title: "Payments",
    items: [
      { id: "customer-payments", label: "Customer Payments", icon: "payment" },
      { id: "supplier-payments", label: "Supplier Payments", icon: "payment" },
      { id: "employee-payments", label: "Employee Payments", icon: "payment" },
    ],
  },
  {
    title: "Vehicles",
    items: [
      { id: "vehicles", label: "Vehicles", icon: "vehicle" },
      { id: "vehicle-maintenance", label: "Vehicle Maintenance", icon: "vehicle" },
      { id: "document-tracking", label: "Document Tracking", icon: "document" },
      { id: "fuel-tracking", label: "Fuel Tracking", icon: "vehicle" },
    ],
  },
  {
    title: "",
    items: [{ id: "reports", label: "Reports", icon: "report" }],
  },
  {
    title: "Banking/Cash",
    items: [
      { id: "bank-cash", label: "Bank", icon: "bank" },
      { id: "bank-transactions", label: "Bank Transaction", icon: "bank" },
      { id: "expenses", label: "Expenses", icon: "payment" },
    ],
  },
  {
    title: "Users",
    items: [{ id: "users", label: "Users List", icon: "people" }],
  },
  {
    title: "Settings",
    items: [{ id: "settings", label: "Settings", icon: "settings" }],
  },
];

export const clientNav: NavGroup[] = [
  {
    title: "Portal",
    items: [
      { id: "client-dashboard", label: "Overview", icon: "dashboard" },
      { id: "client-bookings", label: "My Bookings", icon: "booking" },
      { id: "client-invoices", label: "Invoices", icon: "invoice" },
      { id: "client-payments", label: "Payments", icon: "payment" },
      { id: "client-documents", label: "Documents", icon: "document" },
      { id: "client-support", label: "Support", icon: "support" },
    ],
  },
];

export const dashboardMetrics: Metric[] = [
  { label: "Total Bookings", value: "576", note: "Year-to-date transport jobs", icon: "booking", tone: "accent" },
  { label: "Booking Amount", value: "INR 4,42,10,285.25", note: "Gross booking value", icon: "payment", tone: "info" },
  { label: "Total Invoices", value: "224", note: "Customer and supplier invoices", icon: "invoice", tone: "neutral" },
  { label: "Payments Received", value: "INR 1,34,38,413.95", note: "Customer collections", icon: "payment", tone: "success" },
  { label: "Cash In Hand", value: "INR 33,72,150.95", note: "Operational cash balance", icon: "bank", tone: "warning" },
  { label: "Active Vehicles", value: "128", note: "Fleet ready for dispatch", icon: "vehicle", tone: "accent" },
  { label: "Active Drivers", value: "128", note: "Ready for trips", icon: "people", tone: "success" },
  { label: "Total Customers", value: "288", note: "Customer masters", icon: "people", tone: "neutral" },
];

export const fuelMetrics: Metric[] = [
  { label: "Total Spent", value: "INR 1,90,993.69", note: "Fuel spend in period", icon: "vehicle", tone: "warning" },
  { label: "Avg Efficiency", value: "7.95 KM/L", note: "Calculated from odometer data", icon: "report", tone: "success" },
  { label: "Fuel Cost / KM", value: "INR 1.85", note: "Operational fuel cost", icon: "payment", tone: "info" },
  { label: "Mileage Driven", value: "1,03,316 KM", note: "Distance covered", icon: "vehicle", tone: "accent" },
];

export const clientMetrics: Metric[] = [
  { label: "Shipments In Transit", value: "06", note: "Open customer movements", icon: "booking", tone: "accent" },
  { label: "Outstanding Amount", value: "INR 1,02,000", note: "Pending invoice balance", icon: "invoice", tone: "warning" },
  { label: "Payments This Month", value: "INR 83,900", note: "Collections shared by your team", icon: "payment", tone: "success" },
  { label: "Open Tickets", value: "03", note: "Queries under review", icon: "support", tone: "info" },
];

const peopleForm: FormSectionConfig[] = [
  {
    fields: [
      { label: "First Name", placeholder: "Enter First Name", required: true },
      { label: "Last Name", placeholder: "Enter Last Name" },
      { label: "Email", type: "email", placeholder: "Enter Email" },
      { label: "Phone", placeholder: "Enter Phone" },
      { label: "Joining Date", type: "date", value: "18/09/2025", required: true },
      { label: "Salary Type", type: "select", placeholder: "Choose", options: ["Fixed", "Trip Based", "Monthly"] },
      { label: "Trip Based Salary Type", type: "select", placeholder: "Choose", options: ["Fixed", "Per Trip", "Per KM"] },
      { label: "Is Active", type: "toggle" },
    ],
  },
  {
    title: "Bank Info",
    fields: [
      { label: "Bank Name", placeholder: "Enter Bank Name" },
      { label: "Branch Name", placeholder: "Enter Branch Name" },
      { label: "Account No", placeholder: "Enter Account No" },
    ],
  },
  {
    title: "Additional Info",
    fields: [
      { label: "Emergency Contact Details", type: "textarea", placeholder: "Enter Emergency Contact Details", span: "wide" },
      { label: "Notes", type: "textarea", placeholder: "Enter Notes", span: "wide" },
    ],
  },
];

export const workspaceConfigs: Record<string, WorkspaceConfig> = {
  customers: {
    id: "customers",
    title: "Customers",
    subtitle: "Manage customer masters, credit setup, contact information, and billing defaults.",
    tabs: [{ id: "list", label: "Customer List" }, { id: "create", label: "Customer Add" }],
    stats: [
      { label: "Active Customers", value: "268", note: "Ready for booking", icon: "people", tone: "accent" },
      { label: "Amount To Receive", value: "INR 1,14,44,293.92", note: "Open customer balance", icon: "payment", tone: "success" },
    ],
    table: {
      title: "Customer List",
      description: "Search customer masters, emails, addresses, and activity state.",
      columns: ["S.No", "Customer Name", "Email", "Phone", "Address", "Is Active"],
      rows: [
        ["1", "11 rec test", "11rec@gmail.com", "9909090909", "Beeramguda", "toggle:on"],
        ["2", "Abhay", "abhay@gmail.com", "9179250586", "Ward No.01, Indira Nagar", "toggle:on"],
        ["3", "Aditya Enterprises", "transport@gmail.com", "9878344551", "Madhinaguda", "toggle:on"],
      ],
      footer: "Page 1 of 29 (288 items)",
      searchPlaceholder: "Search customers, email, or city",
    },
    form: {
      title: "Customer Add",
      description: "Create or edit customer master information with credit and address details.",
      sections: [
        { fields: [{ label: "Customer Name", placeholder: "Enter Customer Name", required: true }, { label: "GST No", placeholder: "Enter GST No" }, { label: "Email", type: "email", placeholder: "Enter Email" }, { label: "Phone", placeholder: "Enter Phone" }, { label: "Is Active", type: "toggle" }] },
        { title: "Address Info", fields: [{ label: "Address", placeholder: "Enter Address", span: "wide" }, { label: "City", placeholder: "Enter City" }, { label: "State", type: "select", value: "Telangana", options: ["Telangana", "Maharashtra", "Karnataka"] }, { label: "Country", type: "select", value: "India", options: ["India", "UAE"] }, { label: "Zip Code", placeholder: "Enter Zip Code" }] },
        { title: "Credit Info", fields: [{ label: "Credit Period", placeholder: "Enter Credit Period" }, { label: "Credit Limit", placeholder: "Enter Credit Limit" }, { label: "Opening Date", type: "date", value: "18/09/2025" }, { label: "Opening Balance", placeholder: "Enter Opening Balance" }] },
      ],
    },
  },
  suppliers: {
    id: "suppliers",
    title: "Suppliers",
    subtitle: "Configure fuel vendors, truck owners, workshops, and supplier credit terms.",
    tabs: [{ id: "list", label: "Supplier List" }, { id: "create", label: "Supplier Add" }],
    stats: [
      { label: "Active Suppliers", value: "78", note: "Across transport vendors", icon: "people", tone: "accent" },
      { label: "Amount To Pay", value: "INR 1,14,605", note: "Current supplier balance", icon: "payment", tone: "warning" },
    ],
    table: {
      title: "Supplier List",
      description: "Supplier type, contact details, activity state, and payment posture.",
      columns: ["S.No", "Supplier Name", "Type", "Email", "Phone", "Address", "Is Active"],
      rows: [
        ["1", "Abhay", "Fuel Station", "abhay@gmail.com", "9179250586", "Ward No.01, Indira Nagar", "toggle:on"],
        ["2", "Tr-AC", "Truck Owner", "trac@gmail.com", "7586338522", "22-8-222", "toggle:on"],
        ["3", "Bharat Fuel Station", "Fuel Station", "bharat@fuel.com", "9090909090", "Miyapur", "toggle:on"],
      ],
      footer: "Page 1 of 9 (83 items)",
    },
    form: {
      title: "Supplier Add",
      description: "Capture supplier master, banking, address, and credit information.",
      sections: [
        { fields: [{ label: "Supplier Name", placeholder: "Enter Supplier Name", required: true }, { label: "Supplier Type", type: "select", placeholder: "Choose Supplier Type", options: ["Truck Owner", "Fuel Station", "Workshop"], required: true }, { label: "GST No", placeholder: "Enter GST No" }, { label: "Email", type: "email", placeholder: "Enter Email" }, { label: "Phone", placeholder: "Enter Phone" }, { label: "Is Active", type: "toggle" }] },
        { title: "Address Info", fields: [{ label: "Address", placeholder: "Enter Address", span: "wide" }, { label: "City", placeholder: "Enter City" }, { label: "State", type: "select", value: "Telangana", options: ["Telangana", "Maharashtra"] }, { label: "Country", type: "select", value: "India", options: ["India", "UAE"] }, { label: "Zip Code", placeholder: "Enter Zip Code" }] },
        { title: "Bank Info", fields: [{ label: "Bank Name", placeholder: "Enter Bank Name" }, { label: "Branch Name", placeholder: "Enter Branch Name" }, { label: "Account No", placeholder: "Enter Account No" }, { label: "IFSC", placeholder: "Enter IFSC" }] },
      ],
    },
  },
  drivers: {
    id: "drivers",
    title: "Drivers",
    subtitle: "Track active drivers, salary model, emergency contacts, and bank information.",
    tabs: [{ id: "list", label: "Drivers List" }, { id: "create", label: "Driver Add" }],
    stats: [
      { label: "Active Drivers", value: "128", note: "Available for trip assignments", icon: "people", tone: "success" },
      { label: "Amount To Pay", value: "INR 4,96,48,89,389", note: "Salary and payouts", icon: "payment", tone: "warning" },
    ],
    table: { title: "Drivers List", description: "Filter drivers by name, joining date, salary type, or active flag.", columns: ["S.No", "First Name", "Last Name", "Phone", "Joining Date", "Salary Type", "Trip Based Salary Type", "Is Active"], rows: [["1", "Sanjay", "gff", "9000090000", "01/01/1900", "Fixed", "Fixed", "toggle:on"], ["2", "Ravi Kanth", "gff fr", "9000090001", "01/01/1900", "Fixed", "Fixed", "toggle:on"], ["3", "Samath", "gff fr", "9000090002", "01/01/1900", "Fixed", "Trip", "toggle:on"]], footer: "Page 1 of 16 (152 items)" },
    form: { title: "Driver Add", description: "Create driver records with salary setup, bank details, and emergency notes.", sections: peopleForm },
  },
  employees: {
    id: "employees",
    title: "Employees",
    subtitle: "Maintain non-driver employees, employment type, and salary configuration.",
    tabs: [{ id: "list", label: "Employees List" }, { id: "create", label: "Employee Add" }],
    stats: [
      { label: "Active Employees", value: "137", note: "Back office and field staff", icon: "people", tone: "accent" },
      { label: "Amount To Pay", value: "INR 4,96,53,70,089", note: "Salary payable this cycle", icon: "payment", tone: "warning" },
    ],
    table: { title: "Employees List", description: "Employee type, joining date, salary structure, and active state.", columns: ["S.No", "First Name", "Last Name", "Phone", "Joining Date", "Employee Type", "Salary Type", "Trip Based Salary Type", "Is Active"], rows: [["1", "Sanjay", "gff", "9000090000", "01/01/1900", "Driver", "Fixed", "Fixed", "toggle:on"], ["2", "Ravi Kanth", "gff fr", "9000090001", "01/01/1900", "Driver", "Fixed", "Fixed", "toggle:on"], ["3", "Vardhan", "gcff fr123", "9000090002", "01/01/1900", "Driver", "Fixed", "Trip", "toggle:on"]], footer: "Page 1 of 17 (161 items)" },
    form: { title: "Employee Add", description: "Capture employee master, activity flag, and notes.", sections: peopleForm },
  },
  bookings: {
    id: "bookings",
    title: "Bookings",
    subtitle: "Create dispatches, manage consigner-consignee flows, and monitor invoice status.",
    tabs: [{ id: "list", label: "Booking List" }, { id: "create", label: "Booking Add" }],
    table: { title: "Booking List", description: "Track customer, vehicle, invoice state, and booking status.", columns: ["S.No", "Booking No", "Pickup -> Dropoff Date", "Route", "Vehicle", "Driver", "Customer", "Booking Amount", "Invoice No", "Invoice Amount", "Status", "Booking Status"], rows: [["1", "lo9090", "18/09/2025 -> 18/09/2025", "->", "abc123abc", "Sanjay", "Aditya Enterprises", "0", "-", "0", "badge:Pending Invoice", "badge:Booked"], ["2", "LR501", "18/09/2025 -> 18/09/2025", "->", "AP12 JK8796", "Ravi Kanth", "Aditya Enterprises", "50,000", "INV210", "10,000", "badge:Pending Invoice", "badge:Cancelled"], ["3", "LR499", "17/09/2025 -> 17/09/2025", "->", "reg1", "Samath", "Tiger", "0", "-", "0", "badge:Pending Invoice", "badge:Booked"]], footer: "Page 1 of 41 (402 items)" },
    form: { title: "Booking Add", description: "Operational booking intake with goods, route, billing, and profitability sections.", sections: [{ fields: [{ label: "Booking Number", value: "LR504", required: true }, { label: "Paying Customer", type: "select", value: "Aditya Enterprises", options: ["Aditya Enterprises", "Tiger", "Lion"], required: true }, { label: "Consigner", type: "select", placeholder: "Choose Consigner", options: ["Choose Consigner", "Hyderabad Plant"] }, { label: "Consignee", type: "select", placeholder: "Choose Consignee", options: ["Choose Consignee", "Mumbai Hub"] }, { label: "Booking Status", type: "select", value: "Booked", options: ["Booked", "Completed", "Cancelled"], required: true }, { label: "Pickup Date", type: "date", value: "18/09/2025 05:05 PM" }, { label: "Dropoff Date", type: "date", value: "18/09/2025 05:05 PM" }, { label: "Driver", type: "select", placeholder: "Choose Driver", options: ["Sanjay", "Ravi Kanth"] }] }, { title: "Vehicle Info", fields: [{ label: "Vehicle", type: "select", placeholder: "Choose Vehicle", options: ["AP12 JK 8796", "Reg1"] }, { label: "Start Reading", placeholder: "Enter Start Reading" }, { label: "End Reading", placeholder: "Enter End Reading" }, { label: "Distance (kms)", placeholder: "Enter Distance" }, { label: "Material", placeholder: "Enter Material" }, { label: "Pickup Address", placeholder: "Enter Pickup Address", span: "wide" }, { label: "Dropoff Address", placeholder: "Enter Dropoff Address", span: "wide" }, { label: "Notes", type: "textarea", placeholder: "Enter Notes", span: "full" }] }], aside: [["Freight Amount", "INR 0"], ["Supplier Pay", "INR 0"], ["Fuel Expenses", "INR 0"], ["Profit", "INR 0"]] },
  },
  "customer-invoices": {
    id: "customer-invoices",
    title: "Customer Invoices",
    subtitle: "Create customer invoices against bookings and track outstanding balances.",
    tabs: [{ id: "list", label: "Invoice List" }, { id: "create", label: "Create Invoice" }],
    stats: [
      { label: "Total Invoices", value: "208", note: "Customer invoice count", icon: "invoice", tone: "accent" },
      { label: "Amount To Receive", value: "INR 1,12,76,482.92", note: "Open invoice balance", icon: "payment", tone: "success" },
    ],
    table: { title: "Customer Invoice List", description: "Invoice amount, received amount, balance, and payment state.", columns: ["S.No", "Customer Name", "Invoice No", "Date", "Amount To Receive", "Received Amount", "Balance Due", "Payment Status"], rows: [["1", "11 rec test", "INV211", "18/09/2025 12:08 PM", "8,900", "5,000", "3,900", "badge:Partial"], ["2", "Tiger", "INV210", "17/09/2025 06:54 PM", "1,000", "0", "1,000", "badge:Unpaid"], ["3", "Aditya Enterprises", "INV204", "17/09/2025 05:30 PM", "7,500", "5,000", "2,500", "badge:Partial"]], footer: "Page 1 of 21 (208 items)" },
    form: { title: "Create Customer Invoice", description: "Choose customer, attach booking lines, and generate invoice totals.", sections: [{ fields: [{ label: "Customer Name", type: "select", placeholder: "Choose Customer", options: ["Aditya Enterprises", "Tiger", "Lion"], required: true }, { label: "Invoice Date", type: "date", value: "18/09/2025" }, { label: "Due Date", type: "date", value: "25/09/2025" }, { label: "Reference No", placeholder: "Reference No" }, { label: "Tax Rate", type: "select", value: "GST 0", options: ["GST 0", "GST 5", "GST 12"] }, { label: "Notes", type: "textarea", placeholder: "Enter Notes", span: "full" }] }], aside: [["Sub Total", "INR 0"], ["CGST (0%)", "INR 0"], ["SGST (0%)", "INR 0"], ["Invoice Amount", "INR 0"], ["Amount To Receive", "INR 0"]] },
  },
  "supplier-invoices": {
    id: "supplier-invoices",
    title: "Supplier Invoices",
    subtitle: "Manage supplier bills and outstanding balances linked to booking or fuel.",
    tabs: [{ id: "list", label: "Invoice List" }, { id: "create", label: "Create Invoice" }],
    stats: [
      { label: "Total Invoices", value: "81", note: "Supplier invoice count", icon: "invoice", tone: "accent" },
      { label: "Amount To Pay", value: "INR 3,84,799", note: "Open supplier bills", icon: "payment", tone: "warning" },
    ],
    table: { title: "Supplier Invoice List", description: "Supplier bill number, amount, paid amount, balance, and related entity.", columns: ["S.No", "Supplier Name", "Invoice No", "Date", "Amount To Pay", "Paid Amount", "Balance Due", "Payment Status", "Related To"], rows: [["1", "Tr-Priya", "BILL82", "17/09/2025 03:20 PM", "15,073", "15,073", "0", "badge:Paid", "Booking"], ["2", "Abhay", "BILL81", "05/09/2025 10:55 PM", "225", "225", "0", "badge:Paid", "Fuel Tracking"], ["3", "Prem Trucks", "BILL79", "05/09/2025 07:27 PM", "1,19,400", "0", "1,19,400", "badge:Unpaid", "Booking"]], footer: "Page 1 of 9 (81 items)" },
    form: { title: "Create Supplier Invoice", description: "Choose supplier, attach references, and generate payable totals.", sections: [{ fields: [{ label: "Supplier Name", type: "select", placeholder: "Choose Supplier", options: ["Tr-Priya", "Abhay", "Prem Trucks"], required: true }, { label: "Invoice Date", type: "date", value: "18/09/2025" }, { label: "Due Date", type: "date", value: "18/09/2025" }, { label: "Supplier Bill No", placeholder: "Enter Supplier Bill No" }, { label: "GSTIN", placeholder: "Enter GSTIN" }, { label: "Notes", type: "textarea", placeholder: "Enter Notes", span: "full" }] }], aside: [["Sub Total", "INR 0"], ["CGST (0%)", "INR 0"], ["SGST (0%)", "INR 0"], ["Invoice Amount", "INR 0"], ["Amount To Pay", "INR 0"]] },
  },
  "customer-payments": {
    id: "customer-payments",
    title: "Customer Payments",
    subtitle: "Track receipts, advance allocations, and reference numbers for customers.",
    tabs: [{ id: "list", label: "Payment List" }, { id: "create", label: "New Payment" }],
    stats: [
      { label: "Amount Received", value: "INR 1,24,40,722.95", note: "Collected receipts", icon: "payment", tone: "success" },
      { label: "Amount To Receive", value: "INR 2,37,37,205.87", note: "Outstanding collections", icon: "invoice", tone: "warning" },
    ],
    table: { title: "Customer Payments", description: "Receipt number, received from, date, and amount.", columns: ["S.No", "Received From", "Receipt No", "Date", "Amount"], rows: [["1", "Aditya Enterprises", "REC442", "18/09/2025 02:53 PM", "1,02,375"], ["2", "11 rec test", "REC440", "18/09/2025 12:10 PM", "5,000"], ["3", "elephant", "REC439", "17/09/2025 06:50 PM", "15,000"]], footer: "Page 1 of 41 (406 items)" },
    form: { title: "New Customer Payment", description: "Receive a customer payment and allocate it to pending vouchers or future invoices.", sections: [{ fields: [{ label: "Received From", type: "select", placeholder: "Choose Customer", options: ["Aditya Enterprises", "11 rec test", "elephant"], required: true }, { label: "Payment Type", type: "select", placeholder: "Choose Payment Type", options: ["Against Voucher", "Advance Payment"], required: true }, { label: "Received Account", type: "select", placeholder: "Choose Cash/Bank", options: ["Cash", "SBI", "ICICI"], required: true }, { label: "Date", type: "date", value: "18/09/2025" }, { label: "Amount", placeholder: "Enter Amount", required: true }, { label: "Reference No", placeholder: "Enter Reference No" }, { label: "Notes", type: "textarea", placeholder: "Enter Notes", span: "full" }] }], aside: [["Allocation", "Against Voucher"], ["Already Paid", "No"], ["Receivable", "INR 0"]] },
  },
  "supplier-payments": {
    id: "supplier-payments",
    title: "Supplier Payments",
    subtitle: "Record vendor payouts and allocate against outstanding supplier bills.",
    tabs: [{ id: "list", label: "Payment List" }, { id: "create", label: "New Payment" }],
    stats: [
      { label: "Amount Paid", value: "INR 22,78,543", note: "Supplier payouts", icon: "payment", tone: "success" },
      { label: "Amount Pending", value: "INR 26,63,342", note: "Open payout balance", icon: "invoice", tone: "warning" },
    ],
    table: { title: "Supplier Payments", description: "Payment number, supplier, date, and totals.", columns: ["S.No", "Paid To", "Payment No", "Date", "Total"], rows: [["1", "Abhay", "PAY173", "18/09/2025 12:16 PM", "14,964"], ["2", "Tr-Priya", "PAY172", "17/09/2025 03:31 PM", "13,073"], ["3", "Tr-AC", "PAY170", "09/09/2025 10:51 PM", "70"]], footer: "Page 1 of 16 (158 items)" },
    form: { title: "New Supplier Payment", description: "Record supplier payment, reference, and bill-level allocation.", sections: [{ fields: [{ label: "Paid To", type: "select", placeholder: "Choose Supplier", options: ["Abhay", "Tr-Priya", "Tr-AC"], required: true }, { label: "Payment Type", type: "select", placeholder: "Choose Payment Type", options: ["Against Voucher", "Advance Payment"], required: true }, { label: "Paid From", type: "select", placeholder: "Choose Cash/Bank", options: ["Cash", "SBI", "ICICI"], required: true }, { label: "Date", type: "date", value: "18/09/2025" }, { label: "Amount", placeholder: "Enter Amount", required: true }, { label: "Reference No", placeholder: "Enter Reference No" }, { label: "Notes", type: "textarea", placeholder: "Enter Notes", span: "full" }] }], aside: [["Allocation", "Against Voucher"], ["Already Paid", "No"], ["Payable", "INR 0"]] },
  },
  "employee-payments": {
    id: "employee-payments",
    title: "Employee Payments",
    subtitle: "Handle salary, paid/earned transactions, notes, and employee-level ranges.",
    tabs: [{ id: "list", label: "Payment List" }, { id: "create", label: "Employee Payment Add" }],
    table: { title: "Employee Payment List", description: "Transaction type, nature, amount, payment type and notes.", columns: ["S.No", "Transaction No", "Date", "Employee", "Transaction Type", "Transaction Nature", "Amount", "Payment Type", "Notes"], rows: [["1", "ET512", "17/09/2025", "fm", "Salary", "Earned", "10,000", "-", "Monthly Salary"], ["2", "ET511", "17/09/2025", "sHINE BABU", "Salary", "Earned", "25,000", "-", "Monthly Salary"], ["3", "ET507", "16/09/2025", "sanjay", "Customer Payment", "Paid", "100", "axis gpay", "Paid to Driver"]], footer: "Page 1 of 55 (548 items)" },
    form: { title: "Employee Payment Add", description: "Create salary or other employee-linked financial transactions.", sections: [{ fields: [{ label: "Employee", type: "select", placeholder: "Choose Employee", options: ["fm", "sHINE BABU", "sanjay"], required: true }, { label: "Date", type: "date", value: "18/09/2025" }, { label: "Transaction Type", type: "select", placeholder: "Choose Transaction Type", options: ["Salary", "Advance", "Customer Payment"], required: true }, { label: "Transaction Nature", type: "select", placeholder: "Choose Transaction Nature", options: ["Earned", "Paid"], required: true }, { label: "Amount", placeholder: "Enter Amount", required: true }, { label: "Related To", type: "select", placeholder: "Choose Related To", options: ["Salary", "Trip", "Fuel"], required: true }, { label: "Notes", type: "textarea", placeholder: "Enter Notes", span: "full" }] }], aside: [["Current Month", "01/09/2025 - 30/09/2025"], ["Records", "Preview linked below"], ["Outstanding", "INR 0"]] },
  },
  vehicles: {
    id: "vehicles",
    title: "Vehicles",
    subtitle: "Register vehicles, ownership type, fuel type, and odometer data for fleet control.",
    tabs: [{ id: "list", label: "Vehicle List" }, { id: "create", label: "Vehicle Add" }],
    table: { title: "Vehicle List", description: "Registration number, type, ownership, year, make, and active state.", columns: ["S.No", "Registration Number", "Vehicle Type", "Ownership Type", "Supplier", "Year", "Vehicle Make", "Is Active"], rows: [["1", "mub100", "Open Body Truck", "Own", "-", "3010", "qwqw", "toggle:on"], ["2", "mubmh1122", "Tanker", "Own", "-", "7896", "ddsdfdsfd", "toggle:on"], ["3", "testsaving", "Closed Container", "Own", "-", "2040", "testing", "toggle:on"]], footer: "Page 1 of 14 (137 items)" },
    form: { title: "Vehicle Add", description: "Vehicle registration, ownership, mileage, and notes in one intake form.", sections: [{ fields: [{ label: "Registration Number", placeholder: "Enter Registration Number", required: true }, { label: "Vehicle Type", type: "select", placeholder: "Choose", options: ["Open Body Truck", "Closed Container", "Tanker"], required: true }, { label: "Ownership Type", type: "select", value: "Own", options: ["Own", "Market"], required: true }, { label: "Year", placeholder: "Enter Year", required: true }, { label: "Vehicle Make", placeholder: "Enter Vehicle Make", required: true }, { label: "Color", placeholder: "Enter Color" }, { label: "Model", placeholder: "Enter Model" }, { label: "Fuel Type", type: "select", placeholder: "Choose", options: ["Diesel", "CNG", "Petrol"] }, { label: "Expected Mileage", placeholder: "Enter Expected Mileage" }, { label: "VIN", placeholder: "Enter VIN" }, { label: "Registration Expiry Date", type: "date", value: "18/09/2025" }, { label: "Is Active", type: "toggle" }, { label: "Current Odometer Reading", placeholder: "Enter Odometer" }, { label: "Notes", type: "textarea", placeholder: "Enter Notes", span: "full" }] }] },
  },
  "bank-cash": {
    id: "bank-cash",
    title: "Bank & Cash",
    subtitle: "Manage cash in hand, bank masters, opening balances, and branch information.",
    tabs: [{ id: "list", label: "Bank List" }, { id: "create", label: "Cash & Bank Add" }],
    stats: [
      { label: "Cash In Hand", value: "INR 46,89,658.34", note: "Available for payouts", icon: "bank", tone: "warning" },
      { label: "Money In Banks", value: "INR 53,14,269.18", note: "Bank-side liquidity", icon: "bank", tone: "info" },
    ],
    table: { title: "Bank & Cash", description: "Code, account name, number, cash balance, and bank balance.", columns: ["Code", "Name", "Account No", "Cash Balance", "Bank Balance"], rows: [["01", "Cash", "-", "46,91,658.34", "0"], ["507", "TR IDFC", "-", "0", "62,555"], ["511", "SBI", "-", "0", "51,88,041.86"]], footer: "Page 1 of 3 (25 items)" },
    form: { title: "Cash & Bank Add", description: "Create cash or bank accounts with IFSC, opening balance, and branch mapping.", sections: [{ fields: [{ label: "Name", placeholder: "Enter Name", required: true }, { label: "Type", type: "select", value: "Bank", options: ["Bank", "Cash"], required: true }, { label: "Account Number", placeholder: "Enter Account No" }, { label: "Bank Name", placeholder: "Enter Bank Name" }, { label: "Branch Name", placeholder: "Enter Branch Name" }, { label: "Bank IFSC Code", placeholder: "Enter IFSC" }, { label: "Account Name", placeholder: "Enter Account Name" }, { label: "Opening Date", type: "date", value: "18/09/2025" }, { label: "State", type: "select", value: "Telangana", options: ["Telangana", "Maharashtra"] }, { label: "Country", type: "select", value: "India", options: ["India", "UAE"] }, { label: "Opening Balance", placeholder: "Enter Opening Balance" }] }] },
  },
  "bank-transactions": {
    id: "bank-transactions",
    title: "Bank Transactions",
    subtitle: "Transfer between cash and bank accounts with amount, note, and date tracking.",
    tabs: [{ id: "list", label: "Transaction List" }, { id: "create", label: "Bank Transaction Add" }],
    table: { title: "Bank Transaction List", description: "Voucher, date, account transfer path, and amount.", columns: ["S.No", "Voucher No", "Transaction Date", "From Account", "To Account", "Amount"], rows: [["1", "TRNS6", "18/09/2025 12:34 PM", "SBI", "ICICI", "1,000"], ["2", "TRNS5", "07/08/2025 01:26 PM", "Cash", "ICICI-7890", "1,00,000"], ["3", "TRNS3", "01/08/2025 04:04 PM", "ICICI-5670", "TR IDFC", "50,000"]], footer: "Showing latest 6 transactions" },
    form: { title: "Bank Transaction Add", description: "Transfer money between selected accounts and attach notes.", sections: [{ fields: [{ label: "From Account", type: "select", placeholder: "Choose from account", options: ["Cash", "SBI", "ICICI"], required: true }, { label: "To Account", type: "select", placeholder: "Choose to account", options: ["Cash", "SBI", "ICICI"], required: true }, { label: "Date", type: "date", value: "18/09/2025", required: true }, { label: "Amount", placeholder: "Enter Amount", required: true }, { label: "Notes", type: "textarea", placeholder: "Enter Notes", span: "full" }] }] },
  },
};
