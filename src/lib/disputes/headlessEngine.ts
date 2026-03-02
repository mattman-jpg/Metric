import { db } from "../db/schema";

/**
 * Enterprise Headless Dispute Engine (Credit Repair Cloud Clone Logic)
 * 
 * This engine maps directly to the methodologies extracted from the 
 * Metric Credit Group dispute library (Rounds 1-6 & Advanced Procedures).
 */

export interface ParsedTradeline {
    id: string;
    bureau: "EQUIFAX" | "EXPERIAN" | "TRANSUNION";
    creditorName: string;
    accountNumber: string;
    accountType: "CREDIT_CARD" | "AUTO_LOAN" | "MORTGAGE" | "MEDICAL" | "COLLECTION" | "CHILD_SUPPORT" | "UNKNOWN";
    accountStatus: string; // e.g., '94' for Repo, '93' for Collection
    isEviction: boolean;
    isInquiry: boolean;
    dateOfLastActivity: string;
    previousDisputeRound: number; // 0 if new
    daysSinceLastDispute: number;
}

export interface DisputeStrategyRouting {
    action: "DISPUTE" | "SUPPRESS_INFO" | "FREEZE_BUREAU" | "HOLD";
    templateId: string;
    legalFramework: string;
    targetEntity: "BUREAU" | "FURNISHER";
}

export class HeadlessDisputeRouter {

    /**
     * Triage tradelines based on the Master Dispute Architecture Mapping
     */
    public static routeTradeline(tradeline: ParsedTradeline): DisputeStrategyRouting {

        // --- 1. SPECIALIZED DISPUTE ALGORITHMS ---

        if (tradeline.accountType === "MEDICAL") {
            return {
                action: "DISPUTE",
                targetEntity: "BUREAU",
                templateId: "TEMPLATE_HIPAA_1A",
                legalFramework: "HIPAA Privacy Violation & FDCPA",
            };
        }

        if (tradeline.accountStatus === "94" || tradeline.accountType === "AUTO_LOAN") {
            // Repossession requires strict adherence to UCC-9 and State RISA
            return {
                action: "DISPUTE",
                targetEntity: "FURNISHER", // Bypass Bureau initially
                templateId: "TEMPLATE_REPO_UCC9",
                legalFramework: "UCC-9 Commercially Reasonable Resale Validation",
            };
        }

        if (tradeline.isEviction) {
            return {
                action: "DISPUTE",
                targetEntity: "BUREAU",
                templateId: "TEMPLATE_EVICTION_COURT_JUDGMENT",
                legalFramework: "FCRA & Metro 2 Court Judgment Verification",
            };
        }

        if (tradeline.isInquiry) {
            return {
                action: "DISPUTE",
                targetEntity: "BUREAU",
                templateId: "TEMPLATE_INQUIRY_REMOVAL",
                legalFramework: "15 U.S.C. § 1681b (Permissible Purpose)",
            };
        }


        // --- 2. THE ESCALATION FUNNEL (ROUNDS 1-6) ---

        if (tradeline.previousDisputeRound === 0) {
            return {
                action: "DISPUTE",
                targetEntity: "BUREAU",
                templateId: "TEMPLATE_ROUND_1_METRO_2_COMPLIANCE",
                legalFramework: "FCRA Section 611(5)(A) - Complete Verification Demand",
            };
        }

        if (tradeline.previousDisputeRound === 1 && tradeline.daysSinceLastDispute >= 35) {
            // Bureau responded as "Verified" -> We must demand the Method of Verification (MOV)
            return {
                action: "DISPUTE",
                targetEntity: "BUREAU",
                templateId: "TEMPLATE_ROUND_2_MOV",
                legalFramework: "FCRA 15 U.S.C. § 1681g (Method of Verification)",
            };
        }

        if (tradeline.previousDisputeRound === 2 && tradeline.daysSinceLastDispute >= 35) {
            // Inconsistencies mapping across bureaus
            return {
                action: "DISPUTE",
                targetEntity: "BUREAU",
                templateId: "TEMPLATE_ROUND_3_INCONSISTENCY",
                legalFramework: "FCRA Inconsistent Data Integrity Demand",
            };
        }

        if (tradeline.previousDisputeRound === 3 && tradeline.daysSinceLastDispute >= 35) {
            // Direct to Furnisher dispute (Section 623)
            return {
                action: "DISPUTE",
                targetEntity: "FURNISHER",
                templateId: "TEMPLATE_ROUND_4_SEC_623",
                legalFramework: "FCRA Section 623 Direct Furnisher Dispute",
            };
        }

        if (tradeline.previousDisputeRound >= 4 && tradeline.daysSinceLastDispute >= 35) {
            return {
                action: "DISPUTE",
                targetEntity: "BUREAU", // Send copies to Regulator
                templateId: "TEMPLATE_ROUND_5_INTENT_TO_LITIGATE",
                legalFramework: "Federal Trade Commission / CFPB Complaint Escalation",
            };
        }

        // Default Hold State if still within 30 day investigation window
        return {
            action: "HOLD",
            targetEntity: "BUREAU",
            templateId: "NONE",
            legalFramework: "Pending CRA 30-Day Investigation (FCRA § 611(a)(1)(A))",
        };
    }
}
