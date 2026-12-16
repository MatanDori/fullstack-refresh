console.log("A - Start");

setTimeout(() => {
  console.log("B - Timer");
}, 0);

Promise.resolve().then(() => {
  console.log("C - Promise");
});

process.nextTick(() => {
  console.log("D - Next Tick");
});

console.log("E - End");