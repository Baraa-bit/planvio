export interface User {
  id: string;
  userName: string;
  email: string;
  role: UserRole;
  gender: Gender | null;
  active: boolean;
  birthDate: Date | null;
  passwordHash: string;
  emailVerifiedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export const UserRole = {
  ADMIN: "ADMIN",
  MEMBER: "MEMBER",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const Gender = {
  MALE: "MALE",
  FEMALE: "FEMALE",
} as const;

export type Gender = (typeof Gender)[keyof typeof Gender];
