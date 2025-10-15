// Inverser un tableau

const prompt = require("prompt-sync")();
let arr = [];

for (let i = 0; i < 5; i++) {
  arr[i] = prompt("entrez un nombre :");
}
if (arr.length > 0) {
  let i = 0;
  let j = arr.length - 1;
  while (i < j) {
    let c = arr[i];
    arr[i] = arr[j];
    arr[j] = c;
    i++;
    j--;
  }
}
console.log(arr);
