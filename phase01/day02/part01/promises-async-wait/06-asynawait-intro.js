
const tunggu = (detik) => {
    return new Promise((resolve) => setTimeout(resolve, detik * 1000));
};

// 2. Fungsi async utama
const buatKopi = async () => {
    console.log("1. Pesanan kopi diterima, mulai merebus air...");

    // Berhenti sebentar di sini selama 2 detik (menunggu Promise selesai)
    await tunggu(2);

    console.log("2. Air matang! Mengocok kopi dan menuang ke cangkir...");

    // Berhenti lagi selama 1 detik
    await tunggu(1);

    console.log("3. Kopi siap dihidangkan!");
};

// Jalankan fungsi
buatKopi();