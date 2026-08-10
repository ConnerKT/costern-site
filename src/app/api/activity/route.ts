import { NextResponse } from "next/server";
import { getActivitySnapshot } from "@/lib/activitySource";

export async function GET() {
  const data = await getActivitySnapshot();
  return NextResponse.json(data);
}
