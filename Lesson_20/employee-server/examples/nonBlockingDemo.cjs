const fs = require("node:fs");

console.log("Start");

fs.readFile("index.js", "utf8", (error, data) => {
  if (error) {
    console.error(error);
    return;
  }

  console.log("File loaded");
});

console.log("End");