import http from 'node:http';
import fs from 'node:fs';

const filePath = '../assets/ironwok.mp4';

//memory profiling
setInterval(() => {
  const memory = process.memoryUsage();
  console.log(`----------------------------------------`);
  console.log(`RAM Terpakai (Heap Used) : ${(memory.heapUsed / 1024 / 1024).toFixed(2)} MB`);
  console.log(`RAM Dialokasikan (RSS)   : ${(memory.rss / 1024 / 1024).toFixed(2)} MB`);
  console.log(`----------------------------------------`);
}, 2000);

http.createServer((req, res) => {
    const range = req.headers.range;
    const stat = fs.statSync(filePath);
    const fileSize = stat.size;

    let start = 0;
    let end = fileSize - 1;

    if (range) {
        const parts = range.replace(/bytes=/, "").split("-");
        start = parseInt(parts[0], 10);
        end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    }

    const chunkSize = (end - start) + 1;

    // Set Header
    if (range) {
        res.writeHead(206, {
            'Content-Range': `bytes ${start}-${end}/${fileSize}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': chunkSize,
            'Content-Type': 'video/mp4',
        });
    } else {
        res.writeHead(200, {
            'Content-Length': fileSize,
            'Content-Type': 'video/mp4',
        });
    }

    // Buat Stream
    const fileStream = fs.createReadStream(filePath, { start, end });

    // EVENT MONITORING STREAM
    let bytesTransferred = 0;
    const clientIp = req.socket.remoteAddress;

    console.log(`\n[STREAM STARTED] Request dari ${clientIp} (${start}-${end} bytes)`);

    // Event 'data' dipanggil setiap ada chunk (potongan data) baru dialirkan
    fileStream.on('data', (chunk) => {
        bytesTransferred += chunk.length;
        const progress = ((bytesTransferred / chunkSize) * 100).toFixed(2);
        
        // Cetak status pengiriman di console
        console.log(`Streaming... ${progress}% (${(bytesTransferred / 1024 / 1024).toFixed(2)} MB / ${(chunkSize / 1024 / 1024).toFixed(2)} MB)`);
    });

    // Event 'end' dipanggil saat chunk terakhir selesai dikirim
    fileStream.on('end', () => {
        console.log(`[STREAM FINISHED] Chunk selesai dikirim ke browser!`);
    });

    // Event jika koneksi diputus oleh user di browser (misal tab ditutup / di-pause)
    req.on('close', () => {
        if (bytesTransferred < chunkSize) {
            console.log(`[STREAM CANCELLED] User menutup/menghentikan video sebelum selesai.`);
        }
    });

    fileStream.pipe(res);

}).listen(3000, () => {
    console.log('Server berjalan & memonitor di http://localhost:3000');
});