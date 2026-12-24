import { NextResponse } from "next/server";
import fetchDynamicHTML from "@/data/fetch-dynamic-html"

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(request) {
  const { searchParams } = request.nextUrl;
  const url = searchParams.get("url")
  const waitUntilSelector = searchParams.get("waitUntilSelector")
  try {
    const html = await fetchDynamicHTML({ url, waitUntilSelector })
    return NextResponse.json({ html }, { status: 200 })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
