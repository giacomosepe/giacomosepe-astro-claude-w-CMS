import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./schema";
import { content, cases, settings } from "./schema";
import "dotenv/config";

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN!,
});

const db = drizzle(client, { schema });

async function seed() {
  const existingContent = await db.select().from(content);

  if (existingContent.length > 0) {
    console.log(
      "⚠️  Database already has content. Skipping to protect your data.",
    );
    console.log(
      "   Delete records manually in Turso dashboard first if you want to reset.",
    );
    return;
  }

  const now = new Date().toISOString();

  await db.insert(content).values([
    {
      page: "home",
      section: "header",
      field: "headline",
      value_en:
        "Manager supporting shareholders on value generation | Storytelling, positioning, and processes that build valuable organizations.",
      status: "published",
      updated_at: now,
    },
    {
      page: "home",
      section: "hero",
      field: "statement",
      value_en:
        "Business value grows through clear financial reporting, customer-driven positioning, and scalable operations.",
      status: "published",
      updated_at: now,
    },
    {
      page: "home",
      section: "intro",
      field: "para_1",
      value_en:
        "Investors acquire businesses with clean financials, strong positioning, and operational discipline. I build those.",
      status: "published",
      updated_at: now,
    },
    {
      page: "home",
      section: "intro",
      field: "para_2",
      value_en:
        "Most CEOs are the business. Every decision, every client, every problem flows through them. A company that can't run without its owner has no value on the market — it's a job, not an asset.",
      status: "published",
      updated_at: now,
    },
    {
      page: "home",
      section: "intro",
      field: "para_3",
      value_en:
        "I work alongside owners and investors to build the systems, the positioning, and the financial structure that make a business transferable, scalable, and attractive to PE funds and strategic buyers.",
      status: "published",
      updated_at: now,
    },
    {
      page: "home",
      section: "intro",
      field: "para_4",
      value_en:
        "15 years building value across LP investment, portfolio operations, and founder-led companies. Columbia MBA. €80M+ in originated transactions.",
      status: "published",
      updated_at: now,
    },
  ]);
  await db.delete(settings);

  await db.insert(settings).values([
    {
      key: "linkedin_url",
      value: "https://www.linkedin.com/in/giacomosepe",
      updated_at: now,
    },
    {
      key: "substack_url",
      value: "https://giacomosepe.substack.com",
      updated_at: now,
    },
  ]);

  await db.insert(cases).values([
    {
      company: "IPE Holdings Family Office",
      description_en: "Portfolio oversight and COO of Cotolicious.",
      result_en:
        "Built financial dashboards, streamlined operations, prepared and executed successful exit.",
      order_index: 1,
      status: "published",
      updated_at: now,
    },
    {
      company: "De Picciotto Family Office",
      description_en:
        "Managed multi-company investment portfolio across hospitality and entertainment.",
      result_en: "Supported capital partnerships and divestments.",
      order_index: 2,
      status: "published",
      updated_at: now,
    },
    {
      company: "EQValue Private Equity",
      description_en:
        "Investment professional across €1-10M portfolio holdings.",
      result_en:
        "Originated and closed 4 investments. Performance monitoring across holdings.",
      order_index: 3,
      status: "published",
      updated_at: now,
    },
  ]);

  console.log("✅ Turso database seeded!");
}

seed().catch(console.error);
