const form = document.getElementById("bookingForm");

function tampilkanPeminjaman() {
    const daftar = JSON.parse(
        localStorage.getItem("daftarPeminjaman") || "[]"
    );

    const tempat = document.getElementById("daftarPeminjaman");

    if (daftar.length === 0) {
        tempat.innerHTML = "<p>Belum ada peminjaman.</p>";
        return;
    }

    tempat.innerHTML = daftar.map((data, index) => `
        <div class="feature">
            <strong>${index + 1}. ${data.ruang}</strong>
            <p>Nama: ${data.nama}</p>
            <p>Tanggal: ${data.tanggal}</p>
            <p>Waktu: ${data.mulai} - ${data.selesai}</p>
            <p>Keperluan: ${data.keperluan}</p>
        </div>
    `).join("");
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const data = {
        nama: document.getElementById("nama").value.trim(),
        ruang: document.getElementById("ruang").value,
        tanggal: document.getElementById("tanggal").value,
        mulai: document.getElementById("mulai").value,
        selesai: document.getElementById("selesai").value,
        keperluan: document.getElementById("keperluan").value.trim()
    };

    const error = validateSchedule(
        data.tanggal,
        data.mulai,
        data.selesai
    );

    if (error) {
        showNotification(error, "error");
        return;
    }

    const daftar = JSON.parse(
        localStorage.getItem("daftarPeminjaman") || "[]"
    );

    const bentrok = daftar.some(item =>
        item.ruang === data.ruang &&
        item.tanggal === data.tanggal &&
        data.mulai < item.selesai &&
        data.selesai > item.mulai
    );

    if (bentrok) {
        showNotification(
            "Jadwal ruangan sudah digunakan!",
            "error"
        );
        return;
    }

    daftar.push(data);

    localStorage.setItem(
        "daftarPeminjaman",
        JSON.stringify(daftar)
    );

    showNotification(
        "Peminjaman berhasil diajukan!",
        "success"
    );

    form.reset();
    tampilkanPeminjaman();
});

tampilkanPeminjaman();