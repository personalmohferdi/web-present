# Evaluasi Kelayakan & Dampak Keamanan

Presentasi interaktif Pertemuan 12 (INF1104), dibuat dengan HTML, CSS, dan JavaScript biasa. Tidak memerlukan framework, proses build, server aplikasi, atau instalasi dependency.

## Menjalankan

- Buka `index.html` langsung di browser, atau host folder ini dengan layanan static hosting.
- Untuk GitHub Pages, pilih branch dan folder yang berisi `index.html` (umumnya root repository) pada **Settings → Pages**.
- Seluruh aset menggunakan path relatif sehingga dapat dibuka dari root lokal maupun diterbitkan sebagai project site.

## Navigasi dan kontrol

- Gunakan tombol Sebelumnya/Berikutnya, pemilih slide, atau tombol panah kiri/kanan.
- `Home` dan `End` menuju slide pertama dan terakhir; `F` mengaktifkan atau menutup layar penuh.
- `N` membuka catatan pembicara, `P` membuka mode presenter, dan `Esc` menutup panel.
- Dua permainan mendukung klik untuk memasangkan kartu dan drag-and-drop; kuis menampilkan satu pertanyaan per langkah.

## Memperbarui materi

- Urutan, judul, dan isi slide berada di `js/slides.js`.
- Nama, alokasi pemateri per slide, dan ringkasan arc berada di `js/presenters.js`.
- Catatan pembicara berurutan sesuai slide di `js/notes.js`; setiap catatan harus tetap selaras dengan slide pada indeks yang sama.
- Pasangan latihan berada di `js/games.js`; soal dan pembahasan kuis berada di `js/quiz.js`.
- Tata letak, palet warna, tipografi, dan breakpoint responsif berada di `css/style.css`.

Situs ini menampilkan 24 slide yang diringkas dari materi sumber. Perubahan konten sebaiknya tetap mengikuti istilah, contoh, dan batas pembahasan materi Pertemuan 12.