import fs from 'node:fs';

// 1. Create Read Stream
// highWaterMark: ukuran buffer per potongan (default: 64 KB = 64 * 1024 bytes)
const stream = fs.createReadStream('./contoh.txt', {
  highWaterMark: 16 // Membaca 16 byte per chunk
});

let counter = 1;

// 2. Listen ke event 'data' (dipanggil setiap ada chunk/Buffer baru yang dibaca)
stream.on('data', (chunk) => {
  console.log(`--- Chunk Ke-${counter} ---`);
  console.log('Data Type :', Buffer.isBuffer(chunk) ? 'Buffer' : typeof chunk);
  console.log('Buffer:', chunk);
  console.log('Teks  :', chunk.toString());
  counter++;
});

// 3. Listen ke event 'end' (dipanggil jika seluruh file sudah selesai dibaca)
stream.on('end', () => {
  console.log('\nFile Selesai Dibaca via Stream');
});

// 4. Listen ke event 'error' (dipanggil jika misal file tidak ditemukan)
stream.on('error', (err) => {
  console.error('Terjadi error:', err.message);
});