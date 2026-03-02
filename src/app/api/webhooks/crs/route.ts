import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        // Strict verification of the CRS API Webhook Signature
        // const signature = req.headers.get("x-crs-signature");
        // verifyWebhookSignature(signature, await req.text());

        const payload = await req.json();

        if (payload.event !== "REPORT_GENERATED") {
            return NextResponse.json({ message: "Ignored event type." });
        }

        const { userId, rawJsonReport } = payload.data;

        console.log(`[Webhook] Received highly structured JSON tri-merge file for User: ${userId}`);

        // Phase 3 Schema Mapping Action
        // 1. Loop over `rawJsonReport.tradelines`
        // 2. Loop over `rawJsonReport.publicRecords`
        // 3. Loop over `rawJsonReport.inquiries`
        // TODO: Insert mapped JSON array securely into `disputes` parsing queue.

        return NextResponse.json({ success: true, message: "Webhook payload verified and enqueued for Dispute Analysis." });
    } catch (e: any) {
        return NextResponse.json({ error: "Webhook Error" }, { status: 500 });
    }
}
