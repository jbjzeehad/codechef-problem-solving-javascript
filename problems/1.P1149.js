"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", () => {
  inputString = inputString.trim().split("\n");
  main();
});

function readline() {
  return inputString[currentLine++];
}

//_______ Solution __________

function main() {
  const input = readline().split(" ");
  const X = parseInt(input[0]);
  const Y = parseInt(input[1]);
  const K = parseInt(input[2]);

  const result = Math.abs(X - Y);
  console.log(result <= K ? "YES" : "NO");
}
