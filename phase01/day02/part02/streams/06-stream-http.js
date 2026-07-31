import http from 'node:http';
import fs from 'node:fs';
import zlib from 'node:zlib';

http.createServer((req, res) => {
    // Beri tahu browser bahwa data yang dikirim berformat Gzip
    res.writeHead(200, {
        'Content-Encoding': 'gzip',
        'Content-Type': 'text/plain'
    });

    // Alirkan file, pres secara instan di jalan, lalu kirim ke browser
    fs.createReadStream('./contoh.txt')
        .pipe(zlib.createGzip())
        .pipe(res);
}).listen(3000);
