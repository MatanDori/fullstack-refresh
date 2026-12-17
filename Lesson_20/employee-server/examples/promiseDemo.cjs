const fs = require("node:fs/promises");

console.log("Start");

fs.readFile("index.js", "utf8")
  .then(data => {
    console.log("File loaded");
  })
  .catch(error => {
    console.error(error);
  });

console.log("End");