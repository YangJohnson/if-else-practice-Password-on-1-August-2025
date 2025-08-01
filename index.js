// run `node index.js` in the terminal

const prompt = require('prompt-sync')();

let password = parseFloat(prompt("Please enter your valid password:"));
if (password === 6301) {
  console.log("Welcome to KONE Elevator😊!");
} else {
  console.log("Invalid password!");
}