export type UserRole = "superadmin" | "admin";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isActive: boolean;
  passwordChangedAt?: Date;
}
