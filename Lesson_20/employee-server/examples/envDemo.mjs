import "dotenv/config";

const port = Number(process.env.PORT) || 3000;
const environment = process.env.NODE_ENV;
const appName = process.env.APP_NAME;

console.log("Port:", port);
console.log("Environment:", environment);
console.log("Application:", appName);