import { MongoClient, type ObjectId } from 'mongodb';

export type Lead = {
  name: string;
  phone: string;
  /** Missing on leads from before the form asked for it. */
  email?: string;
  goal: string;
  /** The page the form was sent from. */
  page: string;
  at: Date;
  contacted: boolean;
};

let client: Promise<MongoClient> | undefined;

/** One shared connection. If it fails, the next call tries again. */
function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set');
  client ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect().catch((error) => {
    client = undefined;
    throw error;
  });
  return client;
}

export const leads = async () => (await connect()).db(process.env.MONGODB_DB || 'empreso').collection<Lead>('leads');

export const newestLeads = async (): Promise<(Lead & { _id: ObjectId })[]> => (await leads()).find().sort({ at: -1 }).limit(2000).toArray();
