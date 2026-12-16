const fs = require("node:fs/promises");

async function loadFile() {
  try {
    console.log("Reading file");

    const data = await fs.readFile("index.js", "utf8");

    console.log("File loaded");
  } catch (error) {
    console.error(error);
  }
}

console.log("Start");

loadFile();

console.log("End");