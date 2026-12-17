import "dotenv/config";

export const config = {
  port: Number(process.env.PORT) || 3000,
  environment: process.env.NODE_ENV || "development",
  appName: process.env.APP_NAME || "Employee Server"
};
