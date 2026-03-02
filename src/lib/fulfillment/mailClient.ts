/**
 * Automated Direct Mail API (e.g. LetterStream / PostGrid)
 * Designed to dispatch the generated PDF directly into the USPS physical mail stream 
 * requesting Certified Mail with Electronic Return Receipt (ERR).
 */

const MAIL_API_KEY = process.env.MAIL_API_KEY || "mail-api-key-mock";
const MAIL_API_ENDPOINT = "https://api.postgrid.com/print-mail/v1/letters";

export async function dispatchUSPSCertifiedMail(pdfUrl: string, recipientAddress: any, returnAddress: any): Promise<{ success: boolean; trackingCode?: string; error?: string }> {
    console.log(`[Mail API] Transmitting document to PostGrid for USPS Certified Mail with ERR.`);

    const payloadData = {
        to: recipientAddress,
        from: returnAddress,
        pdf: pdfUrl,
        certified: true,        // Crucial Legal Requirement
        returnReceipt: true,    // Requests the ERR signature payload later
        color: false,
        size: "us_letter"
    };

    try {
        const response = await fetch(MAIL_API_ENDPOINT, {
            method: "POST",
            headers: {
                "x-api-key": MAIL_API_KEY,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payloadData)
        });

        if (!response.ok) {
            return { success: false, error: "Fulfillment API Rejection" };
        }

        const data = await response.json();
        // Returns the USPS Intelligent Mail Barcode tracking string 
        return { success: true, trackingCode: data.id };

    } catch (e: any) {
        return { success: false, error: e.message };
    }
}
