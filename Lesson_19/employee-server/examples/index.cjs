console.log("Hello from Node.js!");
console.log("Node version:", process.version);
console.log("Operating system:", process.platform);
console.log("Current directory:", process.cwd());

console.log("Start!");
setTimeout(() => {console.log("Timer completed");  
}, 3000);
console.log("End");