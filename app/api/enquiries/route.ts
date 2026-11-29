import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { enquirySchema } from "@/lib/validation";
import { venues } from "@/data/venues";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    const d = parsed.data;

    // Honeypot: bots fill this. Pretend success, store nothing.
    if (d.website) return NextResponse.json({ id: 0 }, { status: 201 });

    // Never trust client-sent venue details
    const venue = venues.find((v) => v.id === d.venueId);
    if (!venue) {
      return NextResponse.json(
        { error: "Venue not found", fieldErrors: { venueId: ["Selected venue does not exist"] } },
        { status: 404 }
      );
    }
    if (d.guestCount < venue.minGuests || d.guestCount > venue.maxGuests) {
      return NextResponse.json(
        {
          error: "Guest count out of range",
          fieldErrors: { guestCount: [`${venue.name} hosts ${venue.minGuests}-${venue.maxGuests} guests`] },
        },
        { status: 400 }
      );
    }

    const rows = await sql`
      INSERT INTO enquiries (name, email, phone, venue_id, venue_name, event_type, event_date, guest_count, message)
      VALUES (${d.name}, ${d.email}, ${d.phone}, ${venue.id}, ${venue.name}, ${d.eventType}, ${d.eventDate}, ${d.guestCount}, ${d.message ?? null})
      RETURNING id`;

    return NextResponse.json({ id: rows[0].id, venueName: venue.name }, { status: 201 });
  } catch (err) {
    console.error("Enquiry error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}