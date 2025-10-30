import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest) {

    const page = req.nextUrl.searchParams.get("page") || "1";

    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_USERS_API}?page=${page}&results=5`);
        const data = await res.json()

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({error: "Failed fetch users"}, {status: 500})
    }
}

