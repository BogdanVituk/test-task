import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient()

export async function GET() {

    const users = await prisma.savedUser.findMany({
    include: {
        name: true,
        location: {
        include: {
            coordinates: true
        }
        },
        picture: true
    } });

    return NextResponse.json(users);
    
}



export async function  POST(req: NextRequest) {
    const data = await req.json();
    const newUser = await prisma.savedUser.create({ 
    data: {
        gender: data.gender,
        email: data.email,
        name: {
        create: {
            first: data.name.first,
            last: data.name.last
        }
        },
        location: {
        create: {
            city: data.location.city,
            country: data.location.country,
            coordinates: {
                create: {
                    latitude: data.location.coordinates.latitude,
                    longitude: data.location.coordinates.longitude
                }
            }
        }
        },
        picture: {
        create: {
            large: data.picture.large
        }
        }
    },
    include: {
        name: true,
        location: {
        include: {
            coordinates: true
        }
        },
        picture: true
    } })

    return NextResponse.json(newUser);
}