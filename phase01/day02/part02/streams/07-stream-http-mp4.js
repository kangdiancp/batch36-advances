import http from 'node:http';
import fs from 'node:fs';
import zlib from 'node:zlib';


const filePath = '../assets/ironwok.mp4';

http.createServer((req, res) => {
    //1. get filesize
    const stat = fs.statSync(filePath);

    // 1. kirim header Content-Type menjadi video/mp4
    res.writeHead(200, {
        'Content-Type': 'video/mp4',
        'Content-Length': stat.size
    });

    //hemat ram dan cpu
    fs.createReadStream(filePath).pipe(res);

}).listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});