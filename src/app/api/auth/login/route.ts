import { NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@/src/validators/auth";

export async function POST(request: NextRequest) {
  const data = await request.json();

  const result = loginSchema.safeParse(data);

  if (!result.success) {
    console.error(result.error);
  } else {
    console.log(result.data);
  }
}
