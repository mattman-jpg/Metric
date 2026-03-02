import { pgTable, serial, text, timestamp, boolean, integer, uuid, pgEnum } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["ADMIN", "AGENT", "CUSTOMER"]);
export const bureauEnum = pgEnum("bureau", ["EQUIFAX", "EXPERIAN", "TRANSUNION"]);
export const disputeStatusEnum = pgEnum("dispute_status", ["PENDING", "GENERATED", "MAILED", "DELIVERED", "RESOLVED"]);

export const users = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    email: text("email").notNull().unique(),
    role: roleEnum("role").default("CUSTOMER").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const profiles = pgTable("profiles", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
    legalName: text("legal_name").notNull(),
    dateOfBirth: timestamp("date_of_birth"),
    ssnHash: text("ssn_hash"), // Stored securely encrypted at rest
    stateOfResidence: text("state_of_residence").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const stateCompliance = pgTable("state_compliance", {
    id: serial("id").primaryKey(),
    stateCode: text("state_code").notNull().unique(), // e.g., 'CA', 'FL'
    registrationRequired: boolean("registration_required").default(true).notNull(),
    minimumBondAmount: integer("minimum_bond_amount").notNull().default(0),
    isActive: boolean("is_active").default(false).notNull(), // Is Metric Credit legally allowed to operate here?
});

export const disputes = pgTable("disputes", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id, { onDelete: 'cascade' }).notNull(),
    bureau: bureauEnum("bureau").notNull(),
    status: disputeStatusEnum("status").default("PENDING").notNull(),
    tradelineIdentifier: text("tradeline_identifier"), // Internal reference to the specific tradeline
    complianceViolation: text("compliance_violation"), // E.g., Metro 2 anomalous date error
    disputeDataPayload: text("dispute_data_payload"), // The JSON snapshot used to generate the challenge
    trackingString: text("tracking_string"), // USPS Certified Mail tracking code
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
