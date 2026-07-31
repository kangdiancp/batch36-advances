import fs from 'node:fs';

const source = fs.createReadStream('../assets/ironwok.mp4');
const target = fs.createWriteStream('../assets/ironwok-ep-01.mp4');

// Data stream per chunk
source.pipe(target);

target.on('finish', () => {
    console.log('Copy file done!');
});