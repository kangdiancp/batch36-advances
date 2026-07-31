import { spawn } from 'node:child_process';

// 'stdio: inherit' menghubungkan input/output CMD langsung ke terminal Node.js Anda
const cmd = spawn('cmd.exe', [], { stdio: 'inherit' });

cmd.on('close', (code) => {
  console.log(`Command Prompt ditutup dengan kode exit: ${code}`);
});