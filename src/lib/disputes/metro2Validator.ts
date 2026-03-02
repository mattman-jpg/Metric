/**
 * Metro 2® Format Data Compliance Validator
 * The CDIA (Consumer Data Industry Association) dictates stringent rules for how 
 * data furnishers report consumer credit. If the data is materially inaccurate 
 * or mathematically anomalous according to these rules, it violates the FCRA 
 * and MUST be legally challenged, corrected, or removed.
 */

// A mock subset of a robust Bureau JSON representation of a Tradeline
export interface TradelineJSON {
    accountId: string;
    creditorName: string;
    accountType: string;         // e.g., '07' (Auto), '18' (Credit Card), '48' (Collection)
    accountStatus: string;       // e.g., '11' (Current), '93' (Internal Collection), 'DA' (Deletes)
    paymentHistoryProfile: string; // 24-month grid representation
    dateOpened: string;          // YYYY-MM-DD
    dateOfFirstDelinquency: string | null;  // YYYY-MM-DD. CRITICAL for 7-year FCRA reporting limit
    balanceAmount: number;
    pastDueAmount: number;
    complianceConditionCode: string | null; // e.g., 'XB' (Dispute Resolved), 'XC' (Dispute Pending)
}

export interface DisputeStrategy {
    tradelineId: string;
    creditor: string;
    violationType: string;
    legalArgument: string;
    fcraCitation: string;
}

/**
 * Validates a single tradeline against structural Metro 2 requirements and logic checks.
 */
export function analyzeTradelineMetro2Compliance(tradeline: TradelineJSON): DisputeStrategy | null {

    // Violation 1: FCRA 605(a)(4) limits reporting of negative accounts to 7 years from the Date of First Delinquency (DOFD).
    // The DOFD CANNOT mathematically occur before the Date Opened. 
    // This is a highly common reporting error by third-party debt buyers.
    if (tradeline.dateOfFirstDelinquency && new Date(tradeline.dateOfFirstDelinquency) < new Date(tradeline.dateOpened)) {
        return {
            tradelineId: tradeline.accountId,
            creditor: tradeline.creditorName,
            violationType: "ANOMALOUS_DOFD",
            legalArgument: "The reported Date of First Delinquency precedes the original Date Opened, rendering this tradeline structurally impossible and factually inaccurate under Metro 2 Guidelines.",
            fcraCitation: "15 U.S.C. § 1681e(b)"
        };
    }

    // Violation 2: If an account is 'Charge-off' (Status 97) or 'Collection' (Status 93), it cannot simultaneously 
    // show an ongoing past due amount rising every month if it's been sold to a third party (balance should be $0).
    // Note: Mocking this specific check logic.
    if (tradeline.accountStatus === '93' && tradeline.balanceAmount > 0 && tradeline.pastDueAmount > 0) {
        return {
            tradelineId: tradeline.accountId,
            creditor: tradeline.creditorName,
            violationType: "DUPLICATE_BALANCE_REPORTING",
            legalArgument: "Account indicates a collection status while actively reporting an ascending past due balance, incorrectly inflating the debt-to-income ratio and severely violating CDIA reporting standards.",
            fcraCitation: "15 U.S.C. § 1681s-2(a)"
        };
    }

    // Violation 3: A current account (Status 11) with historical lates MUST have a valid date of last payment.
    if (tradeline.accountStatus === '11' && tradeline.paymentHistoryProfile.includes('3') && !tradeline.dateOfFirstDelinquency) {
        return {
            tradelineId: tradeline.accountId,
            creditor: tradeline.creditorName,
            violationType: "MISSING_MANDATORY_FIELD",
            legalArgument: "Tradeline demonstrates historical 90-day delinquencies but omits the mandatory Date of First Delinquency field, failing to establish the statutory limitation for obsolescence.",
            fcraCitation: "15 U.S.C. § 1681c(c)(1)"
        };
    }

    // Valid / Compliant Tradeline
    return null;
}
