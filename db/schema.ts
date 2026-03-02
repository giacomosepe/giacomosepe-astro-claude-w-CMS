import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const content = sqliteTable("content", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  page: text("page").notNull(), // 'home', 'about', 'contact'
  section: text("section").notNull(), // 'hero', 'intro', 'cta'
  field: text("field").notNull(), // 'title', 'subtitle', 'body'
  value_en: text("value_en").notNull(),
  value_it: text("value_it"), // filled by Claude
  status: text("status").default("draft"), // 'draft' | 'published'
  updated_at: text("updated_at").notNull(),
});

export const translation_reviews = sqliteTable("translation_reviews", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  content_id: integer("content_id").references(() => content.id),
  suggestion_it: text("suggestion_it"),
  feedback: text("feedback"), // your notes to Claude
  approved: integer("approved").default(0), // 0 = pending, 1 = approved
  created_at: text("created_at").notNull(),
});
