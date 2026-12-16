import path from "node:path";

const filePath = path.join("data", "employees.json");

console.log("Relative path:", filePath);
console.log("Absolute path:", path.resolve(filePath));
console.log("File name:", path.basename(filePath));
console.log("Directory:", path.dirname(filePath));
console.log("Extension:", path.extname(filePath));