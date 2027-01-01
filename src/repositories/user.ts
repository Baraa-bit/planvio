import { db } from "@/src/prisma/db";
import { hash } from "argon2";
import * as userType from "@/src/types/userType";
import { error } from "console";

// id: string;
// userName: String;
// email: String;
// role: UserRole;
// gender: Gender | null;
// active: Boolean;
// birthDate: Date | null;
// passwordHash: String;
// emailVerifiedAt: Date | null;
// createdAt: Date;
// updatedAt: Date;

export async function createUser(
  userName: string,
  email: string,
  password: string,
  gender: userType.Gender,
  birthDate: Date,
) {
  return await db.orm.public.User.create({
    userName: userName,
    email: email,
    passwordHash: await hash(password),
    gender: gender,
    birthDate: birthDate,
  });
}

async function getUser(email: string): Promise<userType.User> {
  const user = await db.orm.public.User.where({ email: email })
    .select(
      "id",
      "userName",
      "email",
      "role",
      "gender",
      "active",
      "birthDate",
      "passwordHash",
      "emailVerifiedAt",
      "createdAt",
      "updatedAt",
    )
    .first();
  if (!user) {
    throw new Error("ERROR-Repo: No user found with this email");
  }
  return user;
}

type getUsersType = Pick<userType.User, "id" | "email" | "userName">;

export async function getUsers(): Promise<getUsersType[]> {
  const users = await db.orm.public.User.where({ active: true })
    .select("id", "email", "userName")
    .orderBy((u) => u.createdAt.desc())
    .limit(10)
    .all();
  return users;
}
