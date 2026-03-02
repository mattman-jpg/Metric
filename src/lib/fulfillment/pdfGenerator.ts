import { DisputeStrategy } from "../disputes/metro2Validator";

const PDF_API_KEY = process.env.CRAFT_MY_PDF_API_KEY || "craft-my-pdf-mock";
const TEMPLATE_ID = process.env.DISPUTE_TEMPLATE_ID || "template-123";

/**
 * Executes a dynamically populated PDF generation combining Consumer identity
 * and the specific legal violation crafted by the Headless Dispute Engine.
 */
export async function generateDisputePDF(
    consumerIdentity: { firstName: string, lastName: string, address: string },
    strategy: DisputeStrategy
): Promise<{ success: boolean; pdfUrl?: string; error?: string }> {
    console.log(`[PDF Gen] Bootstrapping Dispute Letter for ${strategy.tradelineId} utilizing CraftMyPDF`);

    const payload = {
        data: {
            consumer_name: `${consumerIdentity.firstName} ${consumerIdentity.lastName}`,
            consumer_address: consumerIdentity.address,
            bureau_name: "TBD", // To be injected by calling function
            account_number: strategy.tradelineId,
            creditor_name: strategy.creditor,
            legal_argument: strategy.legalArgument,
            fcra_citation: strategy.fcraCitation
        },
        template_id: TEMPLATE_ID,
        export_type: "json"
    };

    try {
        const response = await fetch("https://api.craftmypdf.com/v1/create", {
            method: "POST",
            headers: {
                "X-API-KEY": PDF_API_KEY,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error("PDF API Error");

        const data = await response.json();
        return { success: true, pdfUrl: data.file_url };

    } catch (e: any) {
        return { success: false, error: e.message };
    }
}
