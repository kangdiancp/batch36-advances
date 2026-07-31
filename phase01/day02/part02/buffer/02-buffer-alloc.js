const bufEmpty = Buffer.alloc(5);

//fill container with text
bufEmpty.write('kopisasdfasdf');

console.log(bufEmpty);
console.log(bufEmpty.toString())