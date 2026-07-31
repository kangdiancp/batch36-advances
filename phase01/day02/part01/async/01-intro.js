const antrian1 = () => {
    console.log('Antrian 1 : Beli KFC paket A')
}

const antrian2 = () => {
    console.log('Antrian 2 : Beli KFC paket B')
}

const antrian3 = () => {
    console.log('Antrian 3 : Beli KFC paket C')
}

//call 
/* antrian1();
antrian2();
antrian3(); */


const antrianAsync1 = () => {
    setTimeout(() => {
        console.log('Antrian async 1 : Beli KFC paket A')
    }, 400);
}

const antrianAsync2 = () => {
    setTimeout(() => {
        console.log('Antrian async 2 : Beli KFC paket B')
    }, 100);
}

const antrianAsync3 = () => {
    setTimeout(() => {
        console.log('Antrian async 3 : Beli KFC paket C')
    }, 300);
}

//call 
antrianAsync1();
antrianAsync2();
antrianAsync3();