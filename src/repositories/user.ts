import { db } from "@/src/prisma/db";
import { hash } from "argon2";

export async function createUser(
  userName: string,
  email: string,
  password: string,
) {
  return await db.orm.public.User.create({
    userName: userName,
    email: email,
    passwordHash: await hash(password),
  });
}
