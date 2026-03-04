import { NextResponse } from "next/server";
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email(),
  date: z.string().optional(),
  time: z.string().optional(),
  guests: z.number().min(1).max(80),
  specialRequests: z.string().min(10)
});

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as unknown;
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Please provide your event details and guest count." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      message: `Private dining inquiry received for ${parsed.data.guests} guests. Our team will reach out shortly.`
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to process your inquiry right now." },
      { status: 500 }
    );
  }
}
