const { parentPort, workerData } = require('node:worker_threads');
const sharp = require('sharp');

const processImage = async () => {
    try {
        // 1. Menerima data dari main thread via workerData
        const { imageBuffer, width, height } = workerData;

        // 2. Manipulate size image pake sharp
        const resizedBuffer = await sharp(imageBuffer)
            .resize(width, height, { fit: 'cover' })
            .toFormat('jpeg')
            .toBuffer(); // kirim ke buffer (memory)

        // 3. Kirim hasil buffer IMAGE kembali ke main thread
        parentPort.postMessage({ success: true, result: resizedBuffer });
    } catch (error) {
        // Kirim error jika gagal
        parentPort.postMessage({ success: false, error: error.message });
    }
};

processImage();
