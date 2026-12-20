// Demo-Speicher im RAM — später kommt die echte DB dazu.
//export const watchlist: string[] = [];

import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL!);

export async function getWatchlist(userId: string): Promise<string[]> {
  const rows = await sql`SELECT name FROM watchlist WHERE user_id = ${userId}`;
  return rows.map((r) => r.name as string);
}

export async function addToWatchlist(name: string, userId: string): Promise<void> {
  await sql`INSERT INTO watchlist (name, user_id) VALUES (${name}, ${userId})`;
}