import fs from 'fs/promises';
import { createReadStream } from 'fs';

const buf = Buffer.from('halo');

console.log(buf)
// Output: <Buffer h=48 a=61 l=6c 6f>
// why? semua angka karaketer diubah menjadi biner/hexadecimal

//2. reverse
console.log(buf.toString());

//read file using buffer
const readBuffer  = async()=>{
    const data = await fs.readFile('../assets/ironwok.mp4');
    console.log(`file size in RAM : ${data.length} bytes`)
}

readBuffer();
