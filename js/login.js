const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const nim = document.getElementById("nim").value.trim();
    const pesan = document.getElementById("pesan");

    if (nama === "" || nim === "") {
        pesan.textContent = "Semua data wajib diisi!";
        pesan.className = "message error";
        return;
    }

    localStorage.setItem("namaPengguna", nama);
    localStorage.setItem("nimPengguna", nim);

    pesan.textContent = "Login berhasil. Selamat datang, " + nama;
    pesan.className = "message success";
});