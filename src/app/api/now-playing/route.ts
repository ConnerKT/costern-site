import { NextResponse } from "next/server";
import { getNowPlaying } from "@/lib/activitySource";

export async function GET() {
  const data = await getNowPlaying();
  return NextResponse.json(data);
}
