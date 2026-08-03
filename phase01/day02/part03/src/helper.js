const { Worker } = require('node:worker_threads');
const path = require('node:path');

// helper untuk menjalankan worker
const resizeImageInWorker = (imageBuffer, width, height) => {
  return new Promise((resolve, reject) => {
    // 1. Buat Worker baru (1 worker instance : memory sendiri, libuv sendiri)
    const worker = new Worker(path.join(__dirname, 'imageWorker.js'), {
      workerData: { imageBuffer, width, height },
    });

    // 2. Gunakan post message untuk komunikasi antara main-thread dan worker
    worker.on('message', (message) => {
      if (message.success) {
        resolve(message.result);
      } else {
        reject(new Error(message.error));
      }
      worker.terminate(); // terminate worker aflter finish
    });

    // 3. Tangkap error teknis worker
    worker.on('error', (err) => {
      reject(err);
      worker.terminate();
    });

    worker.on('exit', (code) => {
      if (code !== 0) {
        reject(new Error(`Worker stopped with exit code ${code}`));
      }
    });
  });
};

const formatBytes = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

module.exports={resizeImageInWorker,formatBytes}

