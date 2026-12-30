import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      patientName?: string;
      phone?: string;
      email?: string;
      treatment?: string;
      specialist?: string;
      date?: string;
      timeSlot?: string;
      visitType?: string;
    };

    if (!body.patientName?.trim() || !body.phone?.trim() || !body.date) {
      return NextResponse.json(
        { error: "Please provide your name, phone number, and preferred date." },
        { status: 400 }
      );
    }

    const bookingRef = `LUM-${Math.floor(10000 + Math.random() * 90000)}`;

    return NextResponse.json({
      ok: true,
      bookingRef,
      treatment: body.treatment || "Ultra-Thin Porcelain Veneers",
      specialist: body.specialist || "Dr. Elena Vance, DDS",
      date: body.date,
      timeSlot: body.timeSlot || "11:00 AM",
      visitType: body.visitType || "In-Clinic Private Consult",
      prepNote: "HIPAA-encrypted digital intake form sent via SMS. Complimentary valet parking available.",
    });
  } catch {
    return NextResponse.json({ error: "Unable to book appointment right now." }, { status: 500 });
  }
}
