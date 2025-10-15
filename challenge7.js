//Compter les voyelles d’une chaîne

let voyelles = ["a", "e", "i", "o", "u", "y"];

const prompt = require("prompt-sync")();

let chaine = prompt("entrez une chaine de caractere : ");
let c = 0;

for (let i = 0; i < chaine.length; i++) {
  if (voyelles.includes(chaine[i])) {
    c++;
  }
}

console.log("nombre de voyelles  :" + c);
