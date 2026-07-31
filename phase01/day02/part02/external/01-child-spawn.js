import { spawn } from 'node:child_process';

// Jalankan cmd.exe dengan argumen /c start cmd
// 'start' adalah perintah bawaan Windows untuk membuka jendela baru
const cmd = spawn('cmd.exe', ['/c', 'start', 'cmd']);

cmd.on('spawn', () => {
    console.log('Command Prompt berhasil dibuka!');
});

cmd.on('error', (err) => {
    console.error('Gagal membuka Command Prompt:', err.message);
});