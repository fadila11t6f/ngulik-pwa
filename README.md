# NGULIK PWA — Prototipe UAS

Prototipe statis berbasis HTML, CSS, dan JavaScript dengan data dummy/localStorage.

## Cara menjalankan
1. Ekstrak `ngulik_pwa.zip`.
2. Buka folder `ngulik_pwa` di VS Code.
3. Pasang ekstensi **Live Server**.
4. Klik kanan `index.html` → **Open with Live Server**.
5. Untuk PWA, buka melalui `http://localhost` atau HTTPS. Browser akan menawarkan instalasi jika memenuhi syarat.

Alternatif: jalankan server lokal dari folder ini:
- Windows: `py -m http.server 8000`
- Buka `http://localhost:8000`

## Uji di HP
Laptop dan HP harus berada pada jaringan Wi-Fi yang sama. Jalankan server dengan alamat jaringan laptop, lalu buka alamat tersebut dari browser HP. Untuk akses kamera dan instalasi PWA, gunakan HTTPS atau localhost; akses dari IP lokal biasa dapat dibatasi browser. Deploy ke hosting HTTPS (misalnya GitHub Pages/Netlify) untuk uji PWA di HP yang paling mudah.

## Fitur demo
- Navigasi layar onboarding, login, daftar, verifikasi, minat.
- Beranda, katalog, detail kelas, jalur belajar, materi, tantangan.
- XP tersimpan di localStorage.
- Forum, posting demo, profil, portofolio, sertifikat.
- Paket dan pembayaran simulasi (tidak memproses uang).
- Input file tugas/portofolio dengan atribut `capture` untuk menawarkan kamera di perangkat yang mendukung.
- Manifest dan service worker untuk PWA/offline cache dasar.

## Batasan
Tidak ada backend, database server, autentikasi sungguhan, email OTP, payment gateway, sinkronisasi multi-perangkat, atau penyimpanan file permanen. Data bersifat dummy dan lokal pada browser. Kamera dipanggil melalui pemilih file perangkat; browser dapat menampilkan pilihan kamera atau galeri sesuai perangkat dan browser.
