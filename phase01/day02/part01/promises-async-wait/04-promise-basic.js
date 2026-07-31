//1.declare
/* const orderFood = new Promise((resolve, reject) => {
    // kode asynchronous di sini
}); */

/* 
resolve → fungsi yang dipanggil ketika operasi berhasil.
reject → fungsi yang dipanggil ketika operasi gagal. 
*/


//2.
const orderFood = (food) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const isRestoOpen = Math.random() > 0.3

            if (isRestoOpen) {
                resolve({
                    status: "Sukses",
                    food: food,
                    driver: "Agus",
                    estimasi: "10 menit"
                })
            } else {
                reject("Resto udah tutup")
            }

        }, 2000);
    });
}

//3.call using promise chaining
orderFood("ayam geprek")
    .then((res) => {
        console.log(`[Succees] Driver ${res.driver} sedang antara ${res.food}`)
    })
    .catch((error) => {
        console.log(`[Failed] pesanan dibatalkan ${error}`)
    })



//4. call using modern async await arrow function
const prosesOrder = async () => {
    try {
        const result = await orderFood("pizza");
        console.log(`[Succees] Driver ${result.driver} sedang antara ${result.food}`)
    } catch (error) {
        console.log(`[Failed] pesanan dibatalkan ${error}`)
    }
}

//4. call using modern async await
async function processOrders() {
    try {
        const result = await orderFood("pizza");
        console.log(`[Succees] Driver ${result.driver} sedang antara ${result.food}`)
    } catch (error) {
        console.log(`[Failed] pesanan dibatalkan ${error}`)
    }
}

//prosesOrder();