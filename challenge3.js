// Recherche dans un tableau

const prompt = require("prompt-sync")();

let arr = [];
let position = 0;

for (let i = 0; i < 8; i++) {
  arr[i] = Number(prompt("entrez un entier  :  "));
}

let nDerech = prompt("entrez un entier de recherche");
if (arr.length > 0) {
  for (i in arr) {
    if (arr[i] == nDerech) {
      position = i;
    }
  }
}
console.log("la position de  " + nDerech + "  est :" + position);
