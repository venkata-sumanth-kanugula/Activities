import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    return NextResponse.json({ challenge: "Challenge 10", method: request.method });
}

export async function POST(request: NextRequest) {
    const data = await request.json();
    return NextResponse.json({ data, method: request.method });
}