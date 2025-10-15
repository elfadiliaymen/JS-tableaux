//Min et Max d’un tableau

const prompt = require("prompt-sync")();

let arr = [];

for (let i = 0; i < 7; i++) {
  arr[i] = prompt("entrez un entier  :  ");
}
let max = arr[0];
let min = arr[0];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  } else if (arr[i] < min) {
    min = arr[i];
  }
}

console.log("max  : ", max);
console.log("min : ", min);
