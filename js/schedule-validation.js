function validateSchedule(tanggal, mulai, selesai) {

    if (!tanggal || !mulai || !selesai) {
        return "Semua jadwal wajib diisi!";
    }

    const hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0);

    const tanggalDipilih = new Date(tanggal + "T00:00:00");

    if (tanggalDipilih < hariIni) {
        return "Tanggal peminjaman tidak boleh di masa lalu!";
    }

    if (mulai >= selesai) {
        return "Jam selesai harus setelah jam mulai!";
    }

    return "";
}