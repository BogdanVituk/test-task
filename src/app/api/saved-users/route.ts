import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prisma = new PrismaClient()

export async function GET() {

   try {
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
    
   } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ error: 'Failed fetch users' }, { status: 500 });
   }
}



export async function  POST(req: NextRequest) {
    try {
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
        }})

    return NextResponse.json(newUser);
    
   } catch (error) {
    console.error('Error create users:', error);
    return NextResponse.json({ error: 'Failed create users' }, { status: 500 });
   }

}