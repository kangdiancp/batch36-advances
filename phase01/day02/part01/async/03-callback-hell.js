const download = (url, callback) => {
    console.log(`Start downloading file ${url}`);
    setTimeout(() => {
        callback();
    }, 2000);
}

const processData = (callback) => {
    console.log('Proses file yang di-download...');
    setTimeout(() => {
        callback(); // Panggil callback setelah proses selesai
    }, 1500);
}

const saveToDB = (callback) => {
    console.log('Menyimpan data ke database...');
    setTimeout(() => {
        callback(); // Panggil callback setelah database selesai menyimpan
    }, 1500);
}

const sendNotification = () => {
    console.log('Notifikasi berhasil dikirim!');
}


download('file1.zip',()=>{
    console.log(`download file1.zip`)
    download('file2.zip',()=>{
        console.log(`download file2.zip`)
        sendNotification();
    })
})
/* 
//tarohlah kita ingin download file1.zip,file2.zip
download('file1.zip', () => {
    console.log('file1 done');
    download('file2.zip', () => {
        console.log('file2 done');
        download('file3.zip', () => {
            console.log('file3 done');
            processData(() => {
                console.log('data processed');
                saveToDB(() => {
                    console.log('saved to db');
                    sendNotification();
                });
            });
        });
    });
}); */

/*Problem callback : 
* Pyramid of Doom — indentasi semakin dalam ke kanan
* Sulit debug — error di level 5, stack trace panjang dan membingungkan
* Coupling tinggi — kode saling bergantung, sulit dipisah
* Sulit baca — flow logic tersembunyi di dalam nesting
* Sulit handle error — harus kasih callback error di tiap level
*/