import { NextRequest, NextResponse } from "next/server";
import { validateUserStateCompliance } from "@/lib/compliance/stateMatrix";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { stateCode } = body;

        if (!stateCode || typeof stateCode !== "string") {
            return NextResponse.json({ error: "Missing or invalid 'stateCode' payload." }, { status: 400 });
        }

        const complianceCheck = await validateUserStateCompliance(stateCode);

        if (!complianceCheck.authorized) {
            // Under CSO and CROA acts, we must forcefully reject onboarding to prevent federal/state violations.
            return NextResponse.json(
                {
                    error: "State Compliance Violation",
                    message: complianceCheck.reason
                },
                { status: 403 }
            );
        }

        return NextResponse.json({ success: true, message: "State jurisdiction compliance verified. Proceed to E-Sign." });
    } catch (e: any) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
