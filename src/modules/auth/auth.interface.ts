import { UserRole } from "../user/user.interface";

export interface TokenPayload {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

export interface ILogin {
  email: string;
  password: string;
}

export interface IChangePassword {
  oldPassword: string;
  newPassword: string;
}
