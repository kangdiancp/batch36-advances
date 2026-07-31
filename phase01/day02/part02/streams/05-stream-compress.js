import { pipeline } from 'node:stream/promises';
import fs from 'node:fs';
import zlib from 'node:zlib'; // Untuk kompresi gzip

async function zipFile() {
  try {
    // pipeline akan menangani Backpressure (pause/resume) 
    // di antara KETIGA stream ini secara serentak!
    await pipeline(
      fs.createReadStream('../assets/ironwok.mp4'), // Stream 1: Baca
      zlib.createGzip(),                        // Stream 2: Transform (Kompres)
      fs.createWriteStream('../assets/ironwok.gz') // Stream 3: Tulis
    );
    
    console.log('Proses kompresi selesai dengan aman!');
  } catch (err) {
    console.error('Proses gagal dan seluruh stream telah dibersihkan:', err);
  }
}

zipFile();
