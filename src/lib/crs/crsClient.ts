/**
 * Credit Reporting Services (CRS) Unified Data API Client
 * Facilitates the 99% automated retrieval of Tri-Merge JSON credit data.
 */

const CRS_API_BASE_URL = process.env.CRS_API_BASE_URL || "https://sandbox.creditreportingservices.com/api/v2";
const CRS_API_KEY = process.env.CRS_API_KEY || "crs-mock-key";

export interface ConsumerIdentity {
    firstName: string;
    lastName: string;
    ssn: string;
    dateOfBirth: string; // YYYY-MM-DD
    address: {
        street: string;
        city: string;
        state: string;
        zip: string;
    };
}

export async function requestTriMergeCreditReport(userId: string, identity: ConsumerIdentity) {
    // Note: In production, identity fields like SSN must be decrypted here in-memory before transmission.

    console.log(`[CRS API] Requesting Tri-Merge Report for User ID: ${userId}`);

    try {
        const response = await fetch(`${CRS_API_BASE_URL}/credit-reports`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${CRS_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                applicant: identity,
                productType: "TRI_MERGE",
                webhookUrl: `${process.env.APP_BASE_URL}/api/webhooks/crs`
            })
        });

        if (!response.ok) {
            const errBody = await response.text();
            throw new Error(`CRS API Error: ${response.status} - ${errBody}`);
        }

        const data = await response.json();
        return { success: true, reportId: data.reportId, status: "PENDING_WEBHOOK" };

    } catch (error: any) {
        console.error("CRS Integration Error:", error);
        return { success: false, error: error.message };
    }
}
