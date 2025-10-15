//Somme et moyenne d’un tableau

let arr = [13, 17, 2, 7, 19, 5];
let s = 0;
// for (let i = 0; i < arr.length; i++) {
//   s = s + arr[i];
// }

for (i in arr) {
  s = s + arr[i];
}
console.log(s);
