import http from 'node:http';
import fs from 'node:fs';

const filePath = '../assets/ironwok.mp4';

http.createServer((req, res) => {
    const range = req.headers.range;

    // Jika browser meminta bagian spesifik dari video (Range Streaming)
    if (range) {
        const stat = fs.statSync(filePath);
        const fileSize = stat.size;

        // Ambil posisi byte yang diminta browser (misal: bytes=0-1000000)
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
        const chunksize = (end - start) + 1;

        const file = fs.createReadStream(filePath, { start, end });

        res.writeHead(206, { // 206 = Partial Content
            'Content-Range': `bytes ${start}-${end}/${fileSize}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': chunksize,
            'Content-Type': 'video/mp4',
        });

        file.pipe(res);
    } else {
        // Fallback jika dibuka biasa
        const stat = fs.statSync(filePath);
        res.writeHead(200, {
            'Content-Length': stat.size,
            'Content-Type': 'video/mp4',
        });
        fs.createReadStream(filePath).pipe(res);
    }
}).listen(3000);