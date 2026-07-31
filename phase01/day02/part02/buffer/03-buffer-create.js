import fs from 'node:fs/promises';

async function readFile() {
    try {
        const dataBuffer = await fs.readFile('./contoh.txt','utf-8')
        console.log('Data Type :', typeof dataBuffer);
        console.log('Is Buffer?:', Buffer.isBuffer(dataBuffer));
        console.log('FileSize   :', dataBuffer.length, 'bytes');
        console.log('\nTo Hexadecimal');
        console.log(dataBuffer);

        console.log('\n convert to string');
        console.log(dataBuffer.toString())
    } catch (err) {
        console.error(`failed to read file : ${err.message}`)
    }
}

//readFile();

