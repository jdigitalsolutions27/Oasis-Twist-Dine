import { NextResponse } from "next/server";
import { z } from "zod";

const reservationSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email(),
  date: z.string().min(1),
  time: z.string().min(1),
  guests: z.number().min(1).max(20),
  specialRequests: z.string().optional()
});

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as unknown;
    const parsed = reservationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Please complete all reservation details." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message: `Reservation received for ${parsed.data.name} on ${parsed.data.date} at ${parsed.data.time}.`
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to process reservation right now." },
      { status: 500 }
    );
  }
}
