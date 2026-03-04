import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import { settings } from "./schema";
import "dotenv/config";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const db = drizzle(client, { schema: { settings } });

async function run() {
  await db.delete(settings);
  await db.insert(settings).values([
    {
      key: "linkedin_url",
      value: "https://www.linkedin.com/in/giacomosepe",
      updated_at: new Date().toISOString(),
    },
    {
      key: "substack_url",
      value: "https://giacomosepe.substack.com",
      updated_at: new Date().toISOString(),
    },
  ]);
  console.log("✅ Settings fixed!");
}

run().catch(console.error);
