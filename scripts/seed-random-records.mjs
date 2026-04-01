import { MongoClient } from "mongodb";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const envPath = resolve(process.cwd(), ".env.local");
const envText = readFileSync(envPath, "utf8");
const env = Object.fromEntries(
  envText
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith("#") && line.includes("="))
    .map((line) => {
      const index = line.indexOf("=");
      return [line.slice(0, index), line.slice(index + 1)];
    }),
);

const uri = env.MONGODB_URI;
const databaseName = env.MONGODB_DB ?? "transport";

if (!uri) {
  throw new Error("Missing MONGODB_URI in .env.local");
}

const client = new MongoClient(uri);
await client.connect();
const db = client.db(databaseName);

const now = new Date();
const stamp = String(Date.now()).slice(-6);

const collections = {
  customers: [
    ["1", `Aarav Logistics ${stamp}`, `aarav.${stamp}@example.com`, "9876500001", "Hyderabad", "toggle:on"],
    ["2", `Blue Route Cargo ${stamp}`, `blueroute.${stamp}@example.com`, "9876500002", "Secunderabad", "toggle:on"],
  ],
  suppliers: [
    ["1", `Sai Fuel Station ${stamp}`, "Fuel Station", `sai.fuel.${stamp}@example.com`, "9876500003", "Miyapur", "toggle:on"],
    ["2", `Krishna Trucks ${stamp}`, "Truck Owner", `krishna.trucks.${stamp}@example.com`, "9876500004", "Kukatpally", "toggle:on"],
  ],
  drivers: [
    ["1", `Rakesh ${stamp}`, "Sharma", "9876500005", "01/01/2025", "Fixed", "Fixed", "toggle:on"],
  ],
  employees: [
    ["1", `Pooja ${stamp}`, "Mehta", "9876500006", "01/03/2025", "Office", "Monthly", "Fixed", "toggle:on"],
  ],
  vehicles: [
    ["1", `TS09AB${stamp}`, "Open Body Truck", "Own", "-", "2022", "Tata", "toggle:on"],
  ],
  bookings: [
    ["1", `LR${stamp}`, "18/09/2025 -> 18/09/2025", "->", `TS09AB${stamp}`, `Rakesh ${stamp}`, `Aarav Logistics ${stamp}`, "12500", `INV${stamp}`, "12500", "badge:Pending Invoice", "badge:Booked"],
  ],
};

for (const [collectionName, rows] of Object.entries(collections)) {
  const collection = db.collection(collectionName);
  const result = await collection.insertMany(
    rows.map((cells) => ({
      cells,
      createdAt: now,
      updatedAt: now,
    })),
  );
  console.log(`Inserted ${result.insertedCount} rows into ${collectionName}`);
}

await client.close();
console.log("Seed check complete");
