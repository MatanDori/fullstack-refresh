import type { ServerResponse } from "node:http";

export function sendJson(
  res: ServerResponse,
  statusCode: number,
  data: unknown
): void {
  res.writeHead(statusCode, {
    "Content-Type": "application/json"
  });

  res.end(JSON.stringify(data));
}

export function sendText(
  res: ServerResponse,
  statusCode: number,
  message: string
): void {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain"
  });

  res.end(message);
}