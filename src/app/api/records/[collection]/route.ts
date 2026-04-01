import { ObjectId } from "mongodb";
import { getMongoDb } from "@/lib/mongodb";
import { getSeedTable } from "@/lib/record-seeds";

type Params = { collection: string };

async function getCollection(collectionName: string) {
  const db = await getMongoDb();
  return db.collection(collectionName);
}

export async function GET(_request: Request, { params }: { params: Promise<Params> }) {
  const { collection: collectionName } = await params;
  const collection = await getCollection(collectionName);
  const seedTable = getSeedTable(collectionName);

  if (!seedTable) {
    return Response.json({ error: "Unknown collection" }, { status: 404 });
  }

  const items = await collection.find({}).sort({ createdAt: 1, _id: 1 }).toArray();

  return Response.json({
    title: seedTable.title,
    description: seedTable.description,
    columns: seedTable.columns,
    footer: seedTable.footer,
    items: items.map((item, index) => ({
      id: item._id instanceof ObjectId ? item._id.toString() : String(item._id),
      cells: Array.isArray(item.cells) ? item.cells : [],
      index,
    })),
  });
}

export async function POST(request: Request, { params }: { params: Promise<Params> }) {
  const { collection: collectionName } = await params;
  const seedTable = getSeedTable(collectionName);

  if (!seedTable) {
    return Response.json({ error: "Unknown collection" }, { status: 404 });
  }

  const body = (await request.json().catch(() => null)) as { cells?: string[] } | null;
  if (!body?.cells || !Array.isArray(body.cells)) {
    return Response.json({ error: "Missing cells" }, { status: 400 });
  }

  const collection = await getCollection(collectionName);
  const result = await collection.insertOne({
    cells: body.cells,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  return Response.json({ id: result.insertedId.toString() }, { status: 201 });
}