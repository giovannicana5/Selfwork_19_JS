let a = [3, 5, 10, 2, 8];
let somma = a.reduce((total, num) => total + num);
let media = somma /= 5;
let min = a.filter(num => num < media);
console.log(media);
console.log(min);

