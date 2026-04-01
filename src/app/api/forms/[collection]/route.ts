import { getMongoDb } from "@/lib/mongodb";

type Params = { collection: string };

async function getCollection(collectionName: string) {
  const db = await getMongoDb();
  return db.collection(`${collectionName}-forms`);
}

export async function POST(request: Request, { params }: { params: Promise<Params> }) {
  const { collection: collectionName } = await params;
  const body = (await request.json().catch(() => null)) as { title?: string; values?: Record<string, string> } | null;

  if (!body?.values || typeof body.values !== "object") {
    return Response.json({ error: "Missing values" }, { status: 400 });
  }

  const collection = await getCollection(collectionName);
  const result = await collection.insertOne({
    title: body.title ?? collectionName,
    values: body.values,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  return Response.json({ id: result.insertedId.toString() }, { status: 201 });
}