import { neon } from "@neondatabase/serverless";

if (process.env.VERCEL_ENV === "production") {
  console.log("Skipping seed in production");
  process.exit(0);
}

async function seed() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing");
  }

  const sql = neon(process.env.DATABASE_URL);

  await sql`
    INSERT INTO watchlist (name)
    VALUES ('Breaking Bad')
    ON CONFLICT DO NOTHING
  `;

  console.log("Preview seed completed.");
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});