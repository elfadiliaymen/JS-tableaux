// Recherche dans un tableau de chaînes

const prompt = require("prompt-sync")();

let arr = [];
let position = 0;

for (let i = 0; i < 3; i++) {
  arr[i] = prompt("entrez une chaine  :  ");
}

let cDerech = prompt("entrez une chaine de recherche : ");

if (arr.length > 0) {
  for (i in arr) {
    if (arr[i] === cDerech) {
      position = i;
    } else {
      console.log("pas trouver");
    }
  }
}
console.log("la position de  " + cDerech + "  est :" + position);
