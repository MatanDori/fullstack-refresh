import type { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError.js";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (res.headersSent) {
    next(err);
    return;
  }
  if (err instanceof AppError) {
  res.status(err.statusCode).json({ error: err.message });
  return;
}

console.error(err);
res.status(500).json({ error: "Internal server error" });
}