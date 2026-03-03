import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const content = sqliteTable("content", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  page: text("page").notNull(),
  section: text("section").notNull(),
  field: text("field").notNull(),
  value_en: text("value_en").notNull(),
  value_it: text("value_it"),
  status: text("status").default("draft"),
  updated_at: text("updated_at").notNull(),
});

export const cases = sqliteTable("cases", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  company: text("company").notNull(),
  description_en: text("description_en").notNull(),
  description_it: text("description_it"),
  result_en: text("result_en").notNull(),
  result_it: text("result_it"),
  order_index: integer("order_index").default(0),
  status: text("status").default("draft"),
  updated_at: text("updated_at").notNull(),
});

export const translation_reviews = sqliteTable("translation_reviews", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  table_name: text("table_name").notNull(),
  record_id: integer("record_id").notNull(),
  field: text("field").notNull(),
  value_en: text("value_en").notNull(),
  suggestion_it: text("suggestion_it"),
  feedback: text("feedback"),
  approved: integer("approved").default(0),
  created_at: text("created_at").notNull(),
});

export const settings = sqliteTable("settings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updated_at: text("updated_at").notNull(),
});
