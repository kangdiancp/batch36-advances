//alokasi 5 memory address 
const bufEmpty = Buffer.alloc(5);

//fill container with text
bufEmpty.write('kopissss');

console.log(bufEmpty);
console.log(bufEmpty.toString())