import { RequestHandler } from "express";
import AppError from "../errors/AppError";
import catchAsync from "../utils/catchAsync";
import { verifyToken } from "../utils/jwt";
import { User } from "../modules/user/user.model";
import { UserRole } from "../modules/user/user.interface";

const auth = (...roles: UserRole[]): RequestHandler =>
  catchAsync(async (req, _res, next) => {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) throw new AppError(401, "You are not authorized");

    const decoded = verifyToken(header.slice(7));
    const user = await User.findById(decoded.id);
    if (!user) throw new AppError(401, "User not found");
    if (!user.isActive) throw new AppError(403, "This account is deactivated");
    if (user.passwordChangedAt && decoded.iat && user.passwordChangedAt.getTime() / 1000 > decoded.iat) {
      throw new AppError(401, "Password was changed. Please login again");
    }
    if (roles.length && !roles.includes(user.role)) throw new AppError(403, "You do not have permission to do this");

    req.user = { id: String(user._id), email: user.email, role: user.role, name: user.name };
    next();
  });

export default auth;
