export interface User {
  id: string;
  userName: String;
  email: String;
  role: UserRole;
  gender: Gender | null;
  active: Boolean;
  birthDate: Date | null;
  passwordHash: String;
  emailVerifiedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export enum UserRole {
  ADMIN = "ADMIN",
  MEMBER = "MEMBER",
}

export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE",
}
