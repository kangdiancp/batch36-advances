import fs from 'node:fs';

const source = fs.createReadStream('../assets/ironwok.mp4');
const target = fs.createWriteStream('../assets/ironwok-ep-01.mp4');

source.on('data', (chunk) => {
    // copy ke tujuan
    const isHold = target.write(chunk);

    // Jika target bilang FALSE (Buffer penuh/Backpressure)
    if (!isHold) {
        console.log('Backpressure terdeteksi! Pause process copy...');
        source.pause(); // pause dulu
    }
});

// Ketika target selesai mengosongkan buffer-nya di RAM
target.on('drain', () => {
    console.log('Buffer penulisan sudah kosong. Melanjutkan pembacaan...');
    source.resume(); // udah di pause, lanjut read
});
