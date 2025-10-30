import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);

    const lat = searchParams.get('lat');
    const lon = searchParams.get('lon');

    if(!lat || !lon) {
        return NextResponse.json({ error: "Missing latitude or longitude" }, { status: 400 });
    }

    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_WEATHER_API}?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_min,temperature_2m_max&timezone=auto`)
        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch weather" }, { status: 500 });
    }
}