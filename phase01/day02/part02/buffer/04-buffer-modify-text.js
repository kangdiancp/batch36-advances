// 1. Buat Buffer dengan teks "Halo"
const buf = Buffer.from('Halo');

console.log('Sebelum diubah :', buf.toString()); // Halo
console.log('Hex awal       :', buf);            // <Buffer 48 61 6c 6f>

// 2. Ubah karakter pertama 'H' (index 0) menjadi 'M'
// Huruf 'M' dalam kode ASCII / Hexadecimal adalah 0x4d (atau angka decimal 77)
buf[0] = 0x4d; 

// 3. Ubah karakter terakhir 'o' (index 3) menjadi 'u'
// Huruf 'u' dalam ASCII adalah 0x75 (atau angka decimal 117)
buf[3] = 117; 

console.log('Setelah diubah :', buf.toString()); // Malu
console.log('Hex akhir      :', buf);            // <Buffer 4d 61 6c 75>
