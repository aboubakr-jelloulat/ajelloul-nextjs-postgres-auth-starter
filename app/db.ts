import { drizzle } from 'drizzle-orm/postgres-js';
import { pgTable, serial, varchar } from 'drizzle-orm/pg-core';
import { eq } from 'drizzle-orm';
import postgres from 'postgres';
import { genSaltSync, hashSync } from 'bcrypt-ts';

// Optionally, if not using email/pass login, you can
// use the Drizzle adapter for Auth.js / NextAuth
// https://authjs.dev/reference/adapter/drizzle
let client = postgres(`${process.env.POSTGRES_URL!}?sslmode=require`);
let db = drizzle(client);

const users = pgTable('User', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 64 }),
  password: varchar('password', { length: 64 }),
  name: varchar('name', { length: 120 }),
});

let schemaReady: Promise<unknown> | undefined;

function ensureTableExists() {
  schemaReady ??= client.begin(async (sql) => {
    await sql`SELECT pg_advisory_xact_lock(79420631)`;
    await sql`
      CREATE TABLE IF NOT EXISTS "User" (
        id SERIAL PRIMARY KEY,
        email VARCHAR(64),
        password VARCHAR(64)
      )
    `;
    await sql`ALTER TABLE "User" ADD COLUMN IF NOT EXISTS name VARCHAR(120)`;
  }).catch((error) => {
    schemaReady = undefined;
    throw error;
  });

  return schemaReady;
}

export async function getUser(email: string) {
  await ensureTableExists();
  return db.select().from(users).where(eq(users.email, email));
}

export async function createUser(email: string, password: string, name: string) {
  await ensureTableExists();
  const hash = hashSync(password, genSaltSync(10));
  return db.insert(users).values({ email, password: hash, name });
}
