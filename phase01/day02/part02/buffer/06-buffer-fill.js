const buf = Buffer.from('Rahasia123');

// Isi seluruh byte dengan angka 0 (null byte)
buf.fill(0);

console.log(buf);            // <Buffer 00 00 00 00 00 00 00 00 00 00>
console.log(buf.toString()); // (Kosong)