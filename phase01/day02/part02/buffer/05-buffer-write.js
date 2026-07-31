const buf = Buffer.from('Kopi Panas');

// Tulis kata "Dingin" mulai dari index ke-5 (menggantikan "Panas")
buf.write('Dingin', 5);

console.log(buf.toString()); // Kopi Dingin