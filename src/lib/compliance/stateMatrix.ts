export type ComplianceRequirement = {
    registrationRequired: boolean;
    minimumBondAmount: number; // 0 if N/A
    overseeingStatute: string;
};

// Based on the CSO Matrix from the architectural specification
export const StateComplianceMatrix: Record<string, ComplianceRequirement> = {
    "CA": { registrationRequired: true, minimumBondAmount: 100000, overseeingStatute: "CA Civil Code §1789.14" },
    "CO": { registrationRequired: false, minimumBondAmount: 0, overseeingStatute: "Uniform Consumer Credit Code" },
    "DE": { registrationRequired: true, minimumBondAmount: 15000, overseeingStatute: "DE Secretary of State" },
    "FL": { registrationRequired: true, minimumBondAmount: 10000, overseeingStatute: "Dept. of Financial Services" },
    "GA": { registrationRequired: false, minimumBondAmount: 0, overseeingStatute: "GA Consumer Protection Act" },
    "LA": { registrationRequired: false, minimumBondAmount: 100000, overseeingStatute: "LSA-R.S. 9:3573" },
    "MN": { registrationRequired: true, minimumBondAmount: 10000, overseeingStatute: "MN. Stat. § 332.52" },
    "MS": { registrationRequired: true, minimumBondAmount: 50000, overseeingStatute: "Debt Management Services Act" },
    "MO": { registrationRequired: true, minimumBondAmount: 10000, overseeingStatute: "MO. Stat. 407.635" },
    "NE": { registrationRequired: true, minimumBondAmount: 100000, overseeingStatute: "CSO Act (Neb. Rev. Stat. §45-801)" },
    "NV": { registrationRequired: true, minimumBondAmount: 100000, overseeingStatute: "NRS 598.741" },
    "NH": { registrationRequired: false, minimumBondAmount: 25000, overseeingStatute: "NH Rev. Stat. § 359 D:1" },
    "OR": { registrationRequired: true, minimumBondAmount: 25000, overseeingStatute: "OR Rev. Stat. 697.602" }, // Representing upper bound for simplicity
    "PA": { registrationRequired: true, minimumBondAmount: 25000, overseeingStatute: "Credit Services Act (73 P.S. § 2181)" },
    "SC": { registrationRequired: true, minimumBondAmount: 25000, overseeingStatute: "S.C. Stat. § 37-7-103" },
    "TN": { registrationRequired: true, minimumBondAmount: 100000, overseeingStatute: "TCA 47-18-1001" },
    "TX": { registrationRequired: true, minimumBondAmount: 10000, overseeingStatute: "TX Finance Code" },
    "VA": { registrationRequired: true, minimumBondAmount: 50000, overseeingStatute: "VA Code § 59.1-335.4" },
};

/**
 * Validates whether the enterprise is authorized to onboard a user residing in the specified state.
 * In a production scenario, this queries the `state_compliance` database table to verify active bonds.
 */
export async function validateUserStateCompliance(stateCode: string): Promise<{ authorized: boolean; reason?: string }> {
    const rules = StateComplianceMatrix[stateCode.toUpperCase()];

    if (!rules) {
        return { authorized: false, reason: "Unsupported or invalid state jurisdiction." };
    }

    // TODO: DB Query => `SELECT is_active FROM state_compliance WHERE state_code = ${stateCode}`
    // Given we are scaffolding, let's assume we are currently only bonded for testing in FL, GA, and TX.
    const activeAuthorizedStates = ["FL", "GA", "TX"];

    if (!activeAuthorizedStates.includes(stateCode.toUpperCase())) {
        return {
            authorized: false,
            reason: `Platform lacks the active $${rules.minimumBondAmount.toLocaleString()} surety bond or registration required by ${rules.overseeingStatute}.`
        };
    }

    return { authorized: true };
}
