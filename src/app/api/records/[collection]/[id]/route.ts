import { ObjectId } from "mongodb";
import { getMongoDb } from "@/lib/mongodb";

type Params = { collection: string; id: string };

async function getCollection(collectionName: string) {
  const db = await getMongoDb();
  return db.collection(collectionName);
}

export async function PATCH(request: Request, { params }: { params: Promise<Params> }) {
  const { collection: collectionName, id } = await params;
  const body = (await request.json().catch(() => null)) as { cells?: string[] } | null;

  if (!body?.cells || !Array.isArray(body.cells)) {
    return Response.json({ error: "Missing cells" }, { status: 400 });
  }

  const collection = await getCollection(collectionName);
  const result = await collection.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: {
        cells: body.cells,
        updatedAt: new Date(),
      },
    }
  );

  if (!result.matchedCount) {
    return Response.json({ error: "Record not found" }, { status: 404 });
  }

  return Response.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: { params: Promise<Params> }) {
  const { collection: collectionName, id } = await params;
  const collection = await getCollection(collectionName);
  const result = await collection.deleteOne({ _id: new ObjectId(id) });

  if (!result.deletedCount) {
    return Response.json({ error: "Record not found" }, { status: 404 });
  }

  return Response.json({ ok: true });
}