import type { RequestHandler, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { AuthRequest } from "../types/authRequest.js";

export const userAuthMiddle: RequestHandler = async (req, res, next: NextFunction) => {

    const token = req.headers.authorization?.split(" ")[1];
    if (!token)
        return res.status(401).json({ message: "No token, access denied" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string; role: string };
        req.user = decoded; // depends on type
        next();
    } catch {
        res.status(401).json({ message: "Token invalid or expired" });
    }

}


export const authorize = (...roles: string[]): RequestHandler => {
  return (req, res, next) => {
    const authReq = req as unknown as AuthRequest;

    if (!authReq.user || !roles.includes(authReq.user.role)) {
      res.status(403).json({ message: "Access forbidden for your role" });
      return;
    }

    next();
  };
};