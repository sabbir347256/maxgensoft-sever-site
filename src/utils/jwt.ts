import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import config from "../config";
import { TokenPayload } from "../modules/auth/auth.interface";

export const createToken = (payload: TokenPayload) =>
  jwt.sign(payload, config.jwt.secret, { expiresIn: config.jwt.expiresIn as SignOptions["expiresIn"] });

export const verifyToken = (token: string) => jwt.verify(token, config.jwt.secret) as JwtPayload & TokenPayload;
