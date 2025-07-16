import { pgTable, text, serial, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Report schema
export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  date: text("date").notNull(),
  executiveNarrative: jsonb("executive_narrative").notNull(),
  pillarScores: jsonb("pillar_scores").notNull(),
  controlStatus: jsonb("control_status").notNull(),
  clauses: jsonb("clauses").notNull(),
  quickWins: jsonb("quick_wins").notNull(),
  riskCost: jsonb("risk_cost").notNull(),
  methodology: jsonb("methodology").notNull(),
});

// Evidence schema
export const evidence = pgTable("evidence", {
  id: serial("id").primaryKey(),
  clauseId: text("clause_id").notNull(),
  fileName: text("file_name").notNull(),
  s3Key: text("s3_key").notNull(),
  fileType: text("file_type").notNull(),
  lastModified: text("last_modified").notNull(),
});

// Zod schemas
export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
});

export const insertEvidenceSchema = createInsertSchema(evidence).omit({
  id: true,
});

// Types
export type Report = typeof reports.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;
export type Evidence = typeof evidence.$inferSelect;
export type InsertEvidence = z.infer<typeof insertEvidenceSchema>;

// Data structure types
export interface ExecutiveNarrative {
  mandateContext: string;
  discoveredPosture: string;
  leadershipImplications: string;
}

export interface PillarScore {
  name: string;
  score: number;
}

export interface ControlStatus {
  name: string;
  percentage: number;
}

export interface Clause {
  clauseId: string;
  label: string;
  status: 'implemented' | 'partial' | 'missing';
  evidence: string | null;
}

export interface QuickWin {
  id: number;
  action: string;
  effort: string;
  owner: string;
  value: string;
}

export interface RiskCost {
  auditPenalty: string;
  breachExposure: string;
  costOptimisation: string;
}

export interface Methodology {
  scanners: string[];
  scripts: string[];
  checksumList: string[];
}

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
