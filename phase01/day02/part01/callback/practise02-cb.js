//Callback adalah fungsi yang  dikasih ke fungsi lain, 
// dengan perjanjian: "Nanti kalau kerjaanmu selesai, panggil fungsi ini."

//1. callback sync
const notif = () => {
    console.log('download finished');
}

const download = (url, callback) => {
    console.log(`start downloading file ${url}`);
    setTimeout(() => {
       callback();     
    }, 2000);
}

//main execute
download('https://cloudinary/films/movie.zip',notif);

console.log('process another task');

