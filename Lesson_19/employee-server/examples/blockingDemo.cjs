const fs = require("node:fs");

console.log("Start");

const data = fs.readFileSync("index.js", "utf8");

console.log("File loaded");

console.log("End");