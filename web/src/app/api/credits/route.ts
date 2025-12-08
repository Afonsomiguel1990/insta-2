import { NextRequest, NextResponse } from "next/server";
import { getAdminAuth } from "@/lib/firebase/admin";
import { getCredits } from "@/lib/credits";

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get("Authorization");
        if (!authHeader?.startsWith("Bearer ")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const token = authHeader.slice(7);
        const auth = getAdminAuth();
        const decoded = await auth.verifyIdToken(token);
        const uid = decoded.uid;

        const credits = await getCredits(uid);

        return NextResponse.json({ credits });
    } catch (error) {
        console.error("Error fetching credits:", error);
        return NextResponse.json({ error: "Failed to fetch credits" }, { status: 500 });
    }
}
