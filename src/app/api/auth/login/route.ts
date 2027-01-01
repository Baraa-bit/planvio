import { NextRequest, NextResponse } from "next/server";

export async function GET(): Promise<void> {
  return;
}
export async function POST(request: NextRequest) {
  const data = await request.json();
  // call the valid method(data)

}
