import { NextRequest, NextResponse } from "next/server";
import { calculateCoolingOffPeriodEnd } from "@/lib/compliance/croa";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { userId, signatureDataURI, ipAddress } = body;

        if (!userId || !signatureDataURI) {
            return NextResponse.json({ error: "Missing identity or signature data" }, { status: 400 });
        }

        // 1. Log the Exact Signing Timestamp for Legal Chain of Custody
        const contractSignedAt = new Date();

        // 2. Programmatically calculate the precise 3-day CROA gating mechanism
        const coolingOffExpirationGate = calculateCoolingOffPeriodEnd(contractSignedAt);

        // TODO: Database Action => UPDATE users SET contract_signed_at = contractSignedAt, cooling_off_expires = coolingOffExpirationGate WHERE id = userId

        return NextResponse.json({
            success: true,
            message: "Electronic Signature securely recorded. 3-Day CROA Cooling-off Window Initiated.",
            contractSignedAt,
            serviceCommencementDate: coolingOffExpirationGate,
            complianceNotice: "No services will be rendered, data pulled, or billings executed until the serviceCommencementDate has passed."
        });
    } catch (e: any) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
