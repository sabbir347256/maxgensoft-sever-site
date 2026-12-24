import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.join(process.cwd(), ".env") });

const required = (key: string): string => {
  const value = process.env[key];
  if (!value) throw new Error(`Missing environment variable: ${key}`);
  return value;
};

export default {
  env: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 5000,
  databaseUrl: required("DATABASE_URL"),
  clientUrls: (process.env.CLIENT_URLS || "http://localhost:3000").split(",").map((item) => item.trim()),
  bcryptSaltRounds: Number(process.env.BCRYPT_SALT_ROUNDS) || 10,
  jwt: {
    secret: required("JWT_SECRET"),
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },
  superAdmin: {
    name: process.env.SUPER_ADMIN_NAME || "Super Admin",
    email: required("SUPER_ADMIN_EMAIL"),
    password: required("SUPER_ADMIN_PASSWORD"),
  },
};
