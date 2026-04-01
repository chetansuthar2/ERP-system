import { MongoClient } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
  mongoClientPromise?: Promise<MongoClient>;
};

export async function getMongoClient() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("Missing MONGODB_URI environment variable.");
  }

  const client = globalForMongo.mongoClient ?? new MongoClient(uri);
  const clientPromise = globalForMongo.mongoClientPromise ?? client.connect();

  if (process.env.NODE_ENV !== "production") {
    globalForMongo.mongoClient = client;
    globalForMongo.mongoClientPromise = clientPromise;
  }

  return clientPromise;
}

export async function getMongoDb() {
  const databaseName = process.env.MONGODB_DB ?? "transport-erp";
  const mongoClient = await getMongoClient();
  return mongoClient.db(databaseName);
}