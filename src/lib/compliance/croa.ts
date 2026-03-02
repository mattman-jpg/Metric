/**
 * CROA Compliance Utilities
 * Enforces the Federal Credit Repair Organizations Act mandates.
 */

/**
 * Calculates the mandatory 3-day cooling-off period expiration date.
 * Note: CROA explicitly calculates this as 3 business days from the contract signing.
 */
export function calculateCoolingOffPeriodEnd(contractSignedAt: Date): Date {
    const expirationDate = new Date(contractSignedAt);
    let addedDays = 0;

    // Add 3 business days (excluding weekends)
    while (addedDays < 3) {
        expirationDate.setDate(expirationDate.getDate() + 1);
        const dayOfWeek = expirationDate.getDay();
        // 0 = Sunday, 6 = Saturday
        if (dayOfWeek !== 0 && dayOfWeek !== 6) {
            addedDays++;
        }
    }

    return expirationDate;
}

/**
 * Validates if the user is eligible for billing or services based on the cooling-off period.
 * Under CROA, NO advance fees can be charged, and NO services can be rendered 
 * until this 3-day window has fully elapsed.
 */
export function isCoolingOffPeriodExpired(contractSignedAt: Date): { expired: boolean; timeRemainingMs: number } {
    const expirationDate = calculateCoolingOffPeriodEnd(contractSignedAt);
    const now = new Date();

    if (now >= expirationDate) {
        return { expired: true, timeRemainingMs: 0 };
    }

    return { expired: false, timeRemainingMs: expirationDate.getTime() - now.getTime() };
}

/**
 * Arrears Billing Validation
 * Federal law strictly prohibits taking payment before services are 'fully performed'.
 * In our automated system architecture, this validates that the corresponding 
 * dispute letters have been confirmed as physically mailed by the API before executing a charge.
 */
export function validateArrearsBillingEligibility(disputeStatus: string): boolean {
    const validBillableStatuses = ['MAILED', 'DELIVERED', 'RESOLVED'];
    return validBillableStatuses.includes(disputeStatus);
}
