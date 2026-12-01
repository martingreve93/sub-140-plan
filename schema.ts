import { jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Cloud backup of the athlete's plan state, keyed by a private 16-character sync code.
 * Lets Safari and the installed Home Screen app (which have separate storage on iOS) share progress.
 */
export const planStates = pgTable("plan_states", {
  code: text("code").primaryKey(),
  data: jsonb("data").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
