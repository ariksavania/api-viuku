const express = require('express');
const app = express();
const PORT = 3000;

// 1. DAFTAR IP YANG DIIZINKAN (IP WHITELIST)
// Untuk uji coba di komputer sendiri (localhost), masukkan IP local Anda.
const IP_WHITELIST = [
    '127.0.0.1', 
    '::1',
    '::ffff:127.0.0.1'
];

app.get('/apiviu/arrbaik', (req, res) => {
    // 2. AMBIL IP PENGUNJUNG
    const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    // 3. PROSES PENGECEKAN IP
    if (!IP_WHITELIST.includes(clientIp)) {
        // Jika IP TIDAK ada di whitelist, tolak aksesnya!
        return res.status(403).json({
            status: "error",
            message: `Access denied. Your IP (${clientIp}) is not whitelisted.`
        });
    }

    // 4. JIKA IP LOLOS, AMBIL DATA DARI URL
    // URL Contoh: ?username=Budi&domain=gmail.com&password=123&phone=62812...
    const { username, domain, password, phone } = req.query;

    // 5. KIRIM RESPON SUKSES
    res.json({
        status: "success",
        message: "Access granted. Data berhasil diterima!",
        data: {
            username: username || "Tidak ada",
            domain: domain || "Tidak ada",
            phone: phone || "Tidak ada"
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server API berjalan di http://localhost:${PORT}`);
});