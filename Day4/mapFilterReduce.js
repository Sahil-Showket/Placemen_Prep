const arr = [1, 2, 3, 4, 5, 6];

const squares = arr.map(num => num * num);

const even = arr.filter(num => num % 2 === 0);

const sum = arr.reduce((acc, num) => acc + num, 0);

console.log(squares);  
console.log(even);     
console.log(sum);      