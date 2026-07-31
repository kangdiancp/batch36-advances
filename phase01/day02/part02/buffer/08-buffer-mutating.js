//mutable
const original = Buffer.from('kucing');
const slice = original.subarray(0, 3); // Mengambil "dora"

slice.write('kac'); 

// 'original' ikut berubah karena menunjuk ke RAM yang sama!
console.log(original.toString()); // 