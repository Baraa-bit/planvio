import { db } from "@/src/prisma/db";
import { hash } from "argon2";
import { User } from "@/src/types/userType";
import { promises } from "dns";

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

type getUsersType = Pick<User, "id" | "email" | "userName">;

export async function getUsers(): Promise<getUsersType[]> {
  const users = await db.orm.public.User.where({ active: true })
    .select("id", "email", "userName")
    .orderBy((u) => u.createdAt.desc())
    .limit(10)
    .all();
  return users;
}

