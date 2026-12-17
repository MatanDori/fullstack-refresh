import express from "express";
import employeeRouter from "./routes/employeeRoutes.js";
import { logger } from "./middlewares/logger.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { AppError } from "./errors/AppError.js";
import cors from "cors";

export const app = express();
app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(logger);
app.use(express.json());

app.get("/", (req, res) => {
   res.status(200).send("Welcome to Employee Server");  
});

app.get("/hc", (req, res) => {
   res.status(200).send("Server is healthy");  
});

app.use("/employees", employeeRouter);

app.get("/test-error", (req, res) => {
  throw new Error("Test server error");
});

app.use(errorHandler);


 