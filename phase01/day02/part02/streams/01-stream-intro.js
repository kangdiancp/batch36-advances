import { createReadStream } from 'fs';


//2. using stream
const readStream = () => {
  const readStream = createReadStream('../assets/ironwok.mp4');

  // Mengalirkan data per potongan (chunk)
  readStream.on('data', (chunk) => {
    console.log(`Fetch chunk: ${chunk.length} bytes`);
  });
};

readStream();