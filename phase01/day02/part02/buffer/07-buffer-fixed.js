const buf = Buffer.from('Kopi'); // Ukuran hanya 4 byte

buf.write('Kopi Susu'); // " Susu" akan terabaikan

console.log(buf.toString()); // Kopi (tetap 4 byte)