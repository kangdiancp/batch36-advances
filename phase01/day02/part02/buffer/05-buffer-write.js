/* const buf = Buffer.from('Kopi Panas');

// Tulis kata "Dingin" mulai dari index ke-5 (menggantikan "Panas")
buf.write('Dingin', 5);

console.log(buf.toString()); // Kopi Dingin
 */

import { writeFile } from 'node:fs/promises';
import { Buffer } from 'node:buffer';

const saveBufferToFile = async () => {
  try {
    // 1. Contoh membuat Memory Buffer (Bisa berupa teks, gambar, pdf, dll.)
    const memoryBuffer = Buffer.from("this one is from buffer!", "utf-8");

    // 2. Tentukan nama/path file tujuan
    const filePath = './output.txt';

    // 3. Tulis Buffer langsung ke file
    await writeFile(filePath, memoryBuffer);

    console.log(`[SUKSES] Buffer berhasil disimpan ke ${filePath}`);
  } catch (error) {
    console.error(`[ERROR] Gagal menyimpan file: ${error.message}`);
  }
};

saveBufferToFile();