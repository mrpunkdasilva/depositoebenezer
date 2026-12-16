import { MongoClient, type Db } from "mongodb";

const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getUri(): string {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI não configurada");
  }
  return uri;
}

export function getMongoClientPromise(): Promise<MongoClient> {
  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      client = new MongoClient(getUri(), options);
      global._mongoClientPromise = client.connect();
    }
    return global._mongoClientPromise;
  }

  if (!clientPromise) {
    client = new MongoClient(getUri(), options);
    clientPromise = client.connect();
  }
  return clientPromise;
}

export async function getDb(dbName?: string): Promise<Db> {
  const client = await getMongoClientPromise();
  return client.db(dbName || process.env.MONGODB_DB || "depositoebenezer");
}

export default getMongoClientPromise;
