import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import { content } from "./schema";
import "dotenv/config";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const db = drizzle(client, { schema: { content } });

async function run() {
  await db.insert(content).values({
    page: "home",
    section: "header",
    field: "headline",
    value_en:
      "Manager supporting shareholders on value generation | Storytelling, positioning, and processes that build valuable organizations.",
    status: "published",
    updated_at: new Date().toISOString(),
  });
  console.log("✅ Headline added!");
}

run().catch(console.error);
