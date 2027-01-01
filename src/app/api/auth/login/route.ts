import { NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@/src/validators/auth";

export async function POST(request: NextRequest) {
  const data = await request.json();

  const result = loginSchema.safeParse(data);

  if (!result.success) {
    result.error;
  } else {
    result.data;
  }
}
