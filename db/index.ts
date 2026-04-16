import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20, 
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

const globalForDb = global as unknown as { pool: Pool | undefined };
const connection = globalForDb.pool ?? pool;

if (process.env.NODE_ENV !== "production") globalForDb.pool = connection;
export const db = drizzle(connection, { schema });