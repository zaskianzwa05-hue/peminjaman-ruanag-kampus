function showNotification(message, type) {

    const pesan = document.getElementById("pesan");

    if (!pesan) {
        return;
    }

    pesan.textContent = message;

    pesan.className = "message " + type;
}