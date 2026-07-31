import { exec } from 'node:child_process';


exec('cmd.exe /c dir', (error, stdout, stderr) => {
    if (error) {
        console.error(`Error: ${error.message}`);
        return;
    }
    if (stderr) {
        console.error(`Stderr: ${stderr}`);
        return;
    }

    console.log('Hasil dari Command Prompt:\n');
    console.log(stdout);
});