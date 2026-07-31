import fs from 'fs/promises';


const buf = Buffer.from('hallo');

console.log(buf)
// Output: <Buffer 48 61 6c 6f>
// why? semua angka karaketer diubah menjadi biner/hexadecimal

//2. reverse
console.log(buf.toString());

//read file using buffer
const readBuffer  = async()=>{
    const data = await fs.readFile('../assets/ironwok.mp4');
    console.log(`file size in RAM : ${data.length} bytes`)
}

readBuffer();
