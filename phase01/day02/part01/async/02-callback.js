//Callback adalah fungsi yang dikasih ke fungsi lain, 
//dengan kata lain: "Nanti kalau kerjaanmu selesai, panggil fungsi ini."
0
//1. callback 
const notif = () => {
    console.log('download finished');
}

const download = (url, callback) => {
    console.log(`start downloading file ${url}`);

    setTimeout(() => {
       callback();     
    }, 2000);
}

//call
download('https://cloudinary/films/movie.zip',notif)

console.log('process another task')

