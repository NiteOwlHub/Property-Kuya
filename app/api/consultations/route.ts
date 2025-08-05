
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      name, 
      email, 
      phone, 
      preferredDate, 
      preferredTime, 
      timeZone, 
      investment, 
      location, 
      experience, 
      message 
    } = body;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Create consultation in database
    const consultation = await prisma.consultation.create({
      data: {
        name,
        email,
        phone: phone || null,
        preferredDate: preferredDate || null,
        preferredTime: preferredTime || null,
        timeZone: timeZone || null,
        investment: investment || null,
        location: location || null,
        experience: experience || null,
        message: message || null,
        status: "scheduled",
      },
    });

    return NextResponse.json({ 
      success: true, 
      message: "Consultation scheduled successfully",
      consultationId: consultation.id 
    });
  } catch (error) {
    console.error("Error creating consultation:", error);
    return NextResponse.json(
      { error: "Failed to schedule consultation" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const consultations = await prisma.consultation.findMany({
      orderBy: { createdAt: "desc" },
      take: 50, // Limit to recent 50 consultations
    });

    return NextResponse.json({ consultations });
  } catch (error) {
    console.error("Error fetching consultations:", error);
    return NextResponse.json(
      { error: "Failed to fetch consultations" },
      { status: 500 }
    );
  }
}
