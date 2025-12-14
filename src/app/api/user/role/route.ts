import { NextResponse } from "next/server";
import { checkUserRole } from "@/lib/auth";

export async function GET() {
  try {
    const role = await checkUserRole();

    if (!role) {
      return NextResponse.json({ role: null }, { status: 200 });
    }

    return NextResponse.json({ role }, { status: 200 });
  } catch (error) {
    console.error("Error fetching user role:", error);
    return NextResponse.json(
      { error: "Failed to fetch user role" },
      { status: 500 }
    );
  }
}


