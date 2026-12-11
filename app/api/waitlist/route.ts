import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, role, interest, website } = body;

    // Honeypot check: bot protection
    if (website && website.trim() !== "") {
      return NextResponse.json({ success: true, message: "Thank you!" });
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanRole = typeof role === "string" ? role : "student";
    const cleanInterest = typeof interest === "string" ? interest : "finance";

    const { error } = await supabase.from("waitlist").insert([
      {
        email: cleanEmail,
        role: cleanRole,
        interest: cleanInterest,
      },
    ]);

    if (error) {
      // 23505 = duplicate key (already subscribed)
      if (error.code === "23505") {
        return NextResponse.json({
          success: true,
          message: "You're already on the waitlist!",
        });
      }
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: "Failed to join waitlist. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Waitlist API error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
