import { Track } from "@/app/types";
import axios from "axios";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "4", 10);

  const filters = Object.fromEntries(
    Array.from(searchParams.entries()).filter(
      ([key]) => !["page", "limit"].includes(key)
    )
  );

  try {
    const response = await axios.get(`${process.env.SERVER_URL}/campers`);
    let campers = response.data.items;

    campers = campers.filter((item: Track) => {
      return Object.entries(filters).every(([key, value]) => {
        const trackKey = key as keyof Track;
        if (value === "true" || value === "false") {
          return item[trackKey] === (value === "true");
        }
        return String(item[trackKey]).toLowerCase() === value.toLowerCase();
      });
    });

    const start = (page - 1) * limit;
    const paginated = campers.slice(start, start + limit);

    return NextResponse.json({
      items: paginated,
      total: campers.length,
      page,
      limit,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Error fetching data" }, { status: 500 });
  }
}
