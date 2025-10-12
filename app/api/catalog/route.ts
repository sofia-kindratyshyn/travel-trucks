import axios from "axios";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const results = await axios.get(
      "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/campers"
    );
    return NextResponse.json(results.data);
  } catch {
    return NextResponse.json({ error: "Error fetching data" }, { status: 500 });
  }
}
