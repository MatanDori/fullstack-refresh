import type { Request, Response, NextFunction } from "express";

export function logger(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // TODO: Log HTTP method and request URL
    console.log({reqMethod: req.method, reqUrl: req.url});
  // TODO: Continue to the next middleware
  next()
}