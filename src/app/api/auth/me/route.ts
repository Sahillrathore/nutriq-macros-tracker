import { NextResponse } from "next/server";
import { getSession } from "@/src/lib/auth";

export async function GET() {
    const session = await getSession();
    if (!session) {
        return NextResponse.json({ user: null }, { status: 200 });
    }
    return NextResponse.json({
        user: {
            userId: session.userId,
            name: session.name,
            email: session.email,
        },
    });
}