import http from "node:http";
import { getEmployees } from "./services/employeeService.js";
import { sendJson, sendText } from "./utils/response.js";

export const server = http.createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.method === "GET" && req.url === "/") {
    return sendText(res, 200, "Welcome to Employee Server");
  }

  if (req.method === "GET" && req.url === "/hc") {
    return sendText(res, 200, "Server is healthy");
  }

  if (req.method === "GET" && req.url === "/employees") {
    return sendJson(res, 200, getEmployees());
  }

  return sendText(res, 404, "Route not found");
});