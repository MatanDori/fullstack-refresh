import fs from "node:fs/promises";

async function manageFile() {
  try {
    await fs.writeFile("demo.txt", "Hello Node.js!");

    await fs.appendFile("demo.txt", "\nLearning Backend");

    const data = await fs.readFile("demo.txt", "utf8");

    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

manageFile();