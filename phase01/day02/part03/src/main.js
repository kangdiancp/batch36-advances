const { readFile, writeFile } = require('node:fs/promises');
const { resizeImageInWorker,formatBytes } = require('./helper.js');
const path = require('node:path');


const main = async () => {
    try {
        console.log("1. Read file image ke Memory Buffer...");
        const imagePath = path.join(__dirname, 'hino_ranger.webp');
        const originalBuffer = await readFile(imagePath);

        console.log("2. Kirim task ke Worker Thread...");
        console.time("Time Resize");

        // Call worker then resize ke size 300x300
        const resizedBuffer = await resizeImageInWorker(originalBuffer, 300, 300);

        console.timeEnd("Time Resize");

        console.log("3. Menyimpan hasil dari Worker ke disk...");
        // Simpan hasil ke folder src juga
        const outputPath = path.join(__dirname, 'new_hino.jpg');
        await writeFile(outputPath, resizedBuffer);

        console.log("[SUKSES] image berhasil di-resize via Worker Thread!");

        // --- Compare Size ---
        const originalSize = originalBuffer.length; // Ukuran buffer file ori in bytes
        const resizedSize = resizedBuffer.length;   // Ukuran buffer new file  in bytes

        // Hitung persentase perubahan (apakah berkurang/bertambah)
        const sizeDifference = originalSize - resizedSize;
        const percentage = ((Math.abs(sizeDifference) / originalSize) * 100).toFixed(2);
        const isSmaller = sizeDifference > 0;

        console.log("=== Bandingin ukuran file ===");
        console.log(`Original Size : ${formatBytes(originalSize)} (${originalSize} bytes)`);
        console.log(`Resized Size  : ${formatBytes(resizedSize)} (${resizedSize} bytes)`);

        if (isSmaller) {
            console.log(`Hasil : Ukuran berkurang ${percentage}% (${formatBytes(sizeDifference)} lebih kecil)`);
        } else {
            console.log(`Hasil : Ukuran bertambah ${percentage}% (${formatBytes(Math.abs(sizeDifference))} lebih besar)`);
        }
    } catch (error) {
        console.error("[ERROR]", error.message);
    }
};

main();
