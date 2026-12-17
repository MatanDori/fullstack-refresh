const fs = require("node:fs");

console.log("A - Start");

fs.readFile("index.js", "utf8", (error, data) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log("B - File loaded");
});

console.log("C - End");