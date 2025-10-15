//Carrés des éléments d’un tableau

let arr = [2, 5, 7, 8, 9, 1, 3];
let Carrés = [];

for (let i = 0; i < arr.length; i++) {
  Carrés.push(arr[i] ** 2);
}

console.log(Carrés);
