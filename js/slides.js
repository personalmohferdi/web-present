window.PresentationSlides = [
  {
    title: "Evaluasi Kelayakan & Dampak Keamanan",
    eyebrow: "PERTEMUAN 12 · INF1104",
    theme: "cover",
    body: `<div class="cover-copy"><p class="course-line">Evaluasi Solusi &amp; Tata Kelola Risiko</p><h1>Evaluasi Kelayakan<br><span>&amp; Dampak Keamanan</span></h1><p class="cover-subtitle">Feasibility Analysis, Manajemen Perubahan SDM,<br>dan Security Requirements To-Be</p><div class="cover-meta"><span>S1 Teknik Informatika</span><span>ITB Swadharma</span></div></div><div class="cover-art" aria-hidden="true"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div><div class="art-core"><span>To-Be</span><b>✓</b></div><div class="art-node node-a">TELOS</div><div class="art-node node-b">SDM</div><div class="art-node node-c">SEC</div><div class="art-spark spark-a">✳</div><div class="art-spark spark-b">+</div></div>`
  },
  {
    title: "Dari Desain ke Uji Nyata",
    eyebrow: "SEBELUM SOLUSI DIBANGUN",
    theme: "split",
    body: `<div class="split-lead"><span class="big-index">01</span><div><h2>Cetak biru saja<br><em>belum cukup.</em></h2><p>Diagram BPMN To-Be yang baik tetap perlu diuji sebelum diserahkan kepada manajemen.</p></div></div><div class="question-stack"><article class="question-card"><span>01</span><b>Terjangkau secara finansial?</b><small>Biaya, manfaat, dan waktu pengembalian</small></article><article class="question-card"><span>02</span><b>Sanggup dijalankan karyawan?</b><small>Kesiapan operasional dan budaya</small></article><article class="question-card"><span>03</span><b>Aman dari celah baru?</b><small>Perlindungan data dan kontrol sistem</small></article></div>`
  },
  {
    title: "Tujuan & Peta Materi",
    eyebrow: "SUB-CPMK 4.3",
    theme: "roadmap",
    body: `<div class="roadmap-intro"><p class="quote-copy">Mahasiswa mampu mengevaluasi dampak usulan perbaikan proses bisnis (To-Be) terhadap kelayakan operasional, finansial, kesiapan SDM, dan kebutuhan keamanan informasi.</p><span class="quote-mark">“</span></div><div class="roadmap"><article><span>01</span><div><b>Feasibility · TELOS</b><small>Teknis, ekonomis, legal, operasional, jadwal</small></div></article><article><span>02</span><div><b>Manajemen perubahan</b><small>Resistensi, komunikasi, dan cut-over</small></div></article><article><span>03</span><div><b>Security Requirements</b><small>Kontrol keamanan untuk model To-Be</small></div></article><article><span>04</span><div><b>Simulasi &amp; laporan</b><small>Latihan, kuis formatif, dan Bab 5</small></div></article></div>`
  },
  {
    title: "Feasibility: Uji Realitas",
    eyebrow: "BAGIAN I · KERANGKA TELOS",
    theme: "telos",
    body: `<div class="section-heading"><span class="section-chip">01 / KELAYAKAN</span><h2>Jangan biarkan asumsi<br>menjadi <em>biaya proyek.</em></h2><p>Evaluasi kelayakan menguji biaya, jadwal, manfaat, dan kesiapan sebelum keputusan investasi.</p></div><div class="telos-wheel"><div class="wheel-center">Layak<br><small>diterapkan?</small></div><div class="wheel-item t"><b>T</b><span>Technical</span></div><div class="wheel-item e"><b>E</b><span>Economic</span></div><div class="wheel-item l"><b>L</b><span>Legal</span></div><div class="wheel-item o"><b>O</b><span>Operational</span></div><div class="wheel-item s"><b>S</b><span>Schedule</span></div></div><div class="side-note"><b>Keputusan investasi</b><span>Apakah modal kembali?<br>Apakah karyawan bisa memakai?</span></div>`
  },
  {
    title: "T · Kelayakan Teknis",
    eyebrow: "PILAR 1 · TECHNICAL",
    theme: "tech",
    body: `<div class="section-heading"><span class="section-chip">INFRASTRUKTUR · KEAHLIAN · KOMPATIBILITAS</span><h2>Bisakah teknologi<br><em>menopang proses?</em></h2></div><div class="tech-grid"><article class="tech-card"><span class="line-icon">↗</span><h3>Infrastruktur</h3><p>Apakah bandwidth internet dan server cloud mampu menangani throughput beban transaksi?</p><div class="mini-meter"><i style="width:76%"></i></div><small>Bandwidth · kapasitas server</small></article><article class="tech-card"><span class="line-icon">⌘</span><h3>Keahlian teknis</h3><p>Apakah tim internal menguasai integrasi API dan webhook pihak ketiga?</p><div class="skill-dots"><i></i><i></i><i></i><i></i><i class="off"></i></div><small>Developer · integrasi</small></article><article class="tech-card"><span class="line-icon">⌁</span><h3>Kompatibilitas</h3><p>Apakah perangkat lama, seperti printer struk kasir, masih dapat terhubung?</p><div class="device-link"><span>Printer lama</span><b>↔</b><span>Aplikasi baru</span></div><small>Hardware · aplikasi</small></article></div>`
  },
  {
    title: "E · Kelayakan Ekonomis",
    eyebrow: "PILAR 2 · ECONOMIC",
    theme: "economy",
    body: `<div class="section-heading"><span class="section-chip">COST VS BENEFIT ANALYSIS</span><h2>Hitung seluruh biaya,<br>ukur <em>manfaat bersih.</em></h2></div><div class="economy-columns"><article class="money-panel costs"><div class="panel-top"><span>01</span><b>Total Cost of Ownership</b></div><div class="money-row"><strong>CAPEX</strong><p>Biaya awal: lisensi software, server/tablet, jasa konsultan IT.</p></div><div class="money-row"><strong>OPEX</strong><p>Biaya rutin: langganan cloud AWS, pemeliharaan, admin sistem, pelatihan tahunan.</p></div></article><article class="money-panel benefits"><div class="panel-top"><span>02</span><b>Projected Benefits</b></div><div class="money-row"><strong>Terukur</strong><p>Hemat kertas Rp 15 jt/tahun; pangkas lembur Rp 40 jt/tahun; hindari denda salah kirim.</p></div><div class="money-row"><strong>Kualitas</strong><p>Kepuasan pelanggan, citra brand modern, dan laporan real-time bagi direktur.</p></div></article></div><div class="balance-line"><span>INVESTASI</span><i></i><b>MANFAAT BERSIH</b></div>`
  },
  {
    title: "Kuantifikasi Investasi",
    eyebrow: "ROI & PAYBACK PERIOD",
    theme: "formula",
    body: `<div class="formula-head"><span class="section-chip">DUA INDIKATOR DALAM PROPOSAL PROYEK IT</span><h2>Jadikan manfaat<br><em>terukur.</em></h2></div><div class="formula-card"><div class="formula-label"><span>01</span><b>Return on Investment</b></div><div class="equation"><i>ROI periode T</i> = <span class="fraction"><span>Manfaat periode T − Biaya operasi periode T − Investasi awal</span><span>Investasi awal</span></span> × 100%</div><small>Bandingkan manfaat dan biaya pada periode evaluasi yang sama.</small></div><div class="formula-card payback"><div class="formula-label"><span>02</span><b>Payback Period sederhana</b></div><div class="equation">Investasi awal <span class="divide">÷</span> Penghematan kas bersih per bulan</div><small>Berlaku untuk arus kas yang tetap dan positif.</small></div><div class="formula-aside"><span>ROI</span><span>PAYBACK</span><span>PERIODE T</span></div>`
  },
  {
    title: "L · Legal & Compliance",
    eyebrow: "PILAR 3 · BAGIAN II",
    theme: "legal",
    body: `<div class="section-heading"><span class="section-chip handoff">ESTAFET PEMBICARA · KELAYAKAN LANJUTAN</span><h2>Teknologi dan angka<br>harus <em>patuh aturan.</em></h2><p>Dari sisi biaya, kita beralih ke kepatuhan, kesiapan operasi, dan jadwal implementasi.</p></div><div class="legal-grid"><article class="legal-card"><span class="legal-number">01</span><h3>UU PDP</h3><p>Petakan dasar dan tujuan pemrosesan, pembatasan akses, retensi, serta perlindungan sesuai risiko.</p><small>Persetujuan bukan satu-satunya dasar pemrosesan.</small></article><article class="legal-card"><span class="legal-number">02</span><h3>BI &amp; OJK</h3><p>Untuk layanan pembayaran, verifikasi izin dan ruang lingkup penyedia pada sumber regulator yang berlaku.</p><small>Jangan simpulkan kategori izin dari nama produk.</small></article><article class="legal-card"><span class="legal-number">03</span><h3>SLA</h3><p>Periksa target layanan, periode pengukuran, pengecualian, pemulihan, dan mekanisme kompensasi jika disepakati.</p></article></div>`
  },
  {
    title: "O & S · Operasi dan Waktu",
    eyebrow: "PILAR 4 & 5 · TELOS",
    theme: "ops",
    body: `<div class="ops-title"><div><span class="section-chip">OPERATIONAL + SCHEDULE</span><h2>Apakah organisasi siap<br><em>berubah tepat waktu?</em></h2></div><div class="ops-stamp">O<span>+</span>S</div></div><div class="ops-panels"><article class="ops-panel operational"><span class="ops-letter">O</span><div><h3>Operational</h3><p>Apakah staf lapangan yang berusia senior mampu mengoperasikan aplikasi berbasis sentuh tanpa stres?</p><div class="readiness-track"><span>Peran</span><i></i><b>Kesiapan staf</b></div></div></article><article class="ops-panel schedule"><span class="ops-letter">S</span><div><h3>Schedule</h3><p>Apakah sistem registrasi baru siap sebelum musim pendaftaran mahasiswa baru bulan depan?</p><div class="timeline"><span>Rencana</span><i></i><b>Go-live</b></div></div></article></div><div class="ops-footnote">Jadwal perlu diuji terhadap kapasitas tim, dependensi, dan hasil uji.</div>`
  },
  {
    title: "Contoh Matriks Kelayakan TELOS",
    eyebrow: "KASUS ILUSTRATIF · EVALUASI TERPADU",
    theme: "matrix",
    body: `<div class="matrix-title"><div><span class="section-chip handoff">DARI KRITERIA KE STATUS KELAYAKAN</span><h2>Ringkas temuan,<br><em>bukan sekadar opini.</em></h2></div><span class="matrix-mark">TELOS<span>5 DIMENSI</span></span></div><div class="feasibility-table"><div class="table-head"><span>DIMENSI</span><span>PARAMETER UJI</span><span>HASIL KASUS &amp; STATUS</span></div><div class="table-row"><b class="dim t">T</b><span>Koneksi API Midtrans &amp; server PostgreSQL</span><span>Koneksi stabil, dokumentasi SDK lengkap <i class="status feasible">FEASIBLE</i></span></div><div class="table-row"><b class="dim e">E</b><span>Investasi Rp 18 jt; manfaat Rp 35 jt/tahun; biaya operasi Rp 5 jt/tahun</span><span>Ilustrasi ROI 1 tahun 66,7%; payback sederhana 7,2 bulan <i class="status feasible">FEASIBLE</i></span></div><div class="table-row"><b class="dim l">L</b><span>Penyimpanan data KTP di server cloud luar negeri</span><span>Periksa dasar transfer, perlindungan, kontrak, dan risiko <i class="status study">KAJIAN KEPATUHAN</i></span></div><div class="table-row"><b class="dim o">O</b><span>Kasir beralih tanpa struk cetak</span><span>Staf khawatir disalahkan jika selisih <i class="status training">BUTUH PELATIHAN</i></span></div><div class="table-row"><b class="dim s">S</b><span>Target go-live 8 pekan kerja</span><span>Validasi kapasitas, dependensi, dan hasil uji <i class="status validate">VALIDASI JADWAL</i></span></div></div>`
  },
  {
    title: "Mengapa Karyawan Menolak?",
    eyebrow: "BAGIAN III · PERUBAHAN SDM",
    theme: "resistance",
    body: `<div class="resistance-heading"><span class="section-chip handoff">ESTAFET PEMBICARA · MANUSIA DALAM PERUBAHAN</span><h2>Perubahan sistem<br>juga <em>perubahan rasa aman.</em></h2></div><div class="resistance-grid"><article><span class="res-icon">?</span><div class="res-index">01 / KETAKUTAN</div><h3>Kehilangan pekerjaan</h3><p>Karyawan takut otomatisasi software berujung pada PHK massal.</p><div class="emotion-line"><i></i><span>Ketidakpastian</span></div></article><article><span class="res-icon">↺</span><div class="res-index">02 / KEBIASAAN</div><h3>Zona nyaman</h3><p>Cara manual belasan tahun; belajar aplikasi baru terasa menambah beban pikiran.</p><div class="emotion-line"><i></i><span>Beban belajar</span></div></article><article><span class="res-icon">◎</span><div class="res-index">03 / KETERLIBATAN</div><h3>Tak dimintai masukan</h3><p>Staf merasa sistem dipaksakan manajemen tanpa pernah meminta pendapat mereka.</p><div class="emotion-line"><i></i><span>Kurang dipercaya</span></div></article></div>`
  },
  {
    title: "Transisi dengan Model Kurt Lewin",
    eyebrow: "UNFREEZE · CHANGE · REFREEZE",
    theme: "lewin",
    body: `<div class="lewin-top"><span class="section-chip">MODEL 3 TAHAP PERUBAHAN</span><h2>Perubahan perlu<br><em>dipandu bertahap.</em></h2></div><div class="lewin-flow"><article class="lewin-step"><span class="step-no">01</span><div class="ice-graphic"><i></i><i></i><i></i></div><div><h3>Unfreeze</h3><b>Mencairkan</b><p>Bangun kesadaran dengan data: mengapa sistem manual lama merugikan dan tak bisa dipertahankan.</p></div></article><span class="flow-arrow">→</span><article class="lewin-step active"><span class="step-no">02</span><div class="ice-graphic melting"><i></i><i></i><i></i></div><div><h3>Change</h3><b>Beralih</b><p>Pelatihan intensif, pendampingan harian, dan masa transisi paralel sistem lama–baru.</p></div></article><span class="flow-arrow">→</span><article class="lewin-step"><span class="step-no">03</span><div class="ice-graphic solid"><i></i><i></i><i></i></div><div><h3>Refreeze</h3><b>Membekukan</b><p>Tetapkan SOP baru, hapus formulir lama, dan beri reward kepada divisi yang cepat beradaptasi.</p></div></article></div><div class="lewin-ribbon">SADAR → BERLATIH → MENJADI STANDAR</div>`
  },
  {
    title: "Komunikasi & Strategi Cut-over",
    eyebrow: "BAGIAN IV · MENGELOLA IMPLEMENTASI",
    theme: "cutover",
    body: `<div class="cutover-head"><div><span class="section-chip handoff">ESTAFET PEMBICARA · STRATEGI PENERAPAN</span><h2>Bangun komitmen,<br><em>bukan kepatuhan kaku.</em></h2></div><div class="wiifm">WIIFM<span>What's In It For Me?</span></div></div><div class="change-tools"><article><span class="tool-label">KOMUNIKASI</span><h3>Tunjukkan manfaat personal</h3><p>Jelaskan bahwa software To-Be dapat membebaskan karyawan dari jam lembur yang melelahkan.</p></article><article><span class="tool-label">CHAMPIONS</span><h3>Libatkan rekan sebaya</h3><p>Pilih staf muda yang berpengaruh sebagai duta percontohan bagi rekan-rekannya.</p></article></div><div class="cutover-label"><b>4 CARA CUT-OVER</b><span>Pilih pendekatan sesuai konteks dan risiko</span></div><div class="cutover-grid"><article><b>Direct</b><span>Big Bang · sistem lama langsung dimatikan; risiko crash tinggi.</span></article><article class="recommended"><b>Parallel</b><span>Kedua sistem berjalan bersamaan 1 bulan hingga data identik dan staf terbiasa.</span><i>PALING AMAN</i></article><article><b>Pilot</b><span>Uji di satu gerai; setelah stabil, lanjut ke 20 cabang lainnya.</span></article><article><b>Phased</b><span>Modul pendaftaran, pembayaran, lalu inventori diluncurkan bertahap.</span></article></div>`
  },
  {
    title: "SOP, Helpdesk & Shadow IT",
    eyebrow: "PENGAMAN PERUBAHAN DI LAPANGAN",
    theme: "support",
    body: `<div class="support-left"><span class="section-chip">JANGAN BIARKAN CELAH OPERASIONAL</span><h2>Aplikasi rumit dapat<br>mendorong <em>Shadow IT.</em></h2><p>Jika form To-Be berbelit dan lambat, staf mungkin kembali mencatat di buku saku atau grup WhatsApp pribadi—data keluar dari pengelolaan keamanan resmi.</p><div class="quote-card">“Culture eats technology for breakfast.”<small>Insight budaya vs teknologi · refleksi pembelajaran</small></div></div><div class="support-right"><article><span>01</span><div><b>SOP bersama BPMN</b><p>Lampirkan diagram To-Be, screenshot antarmuka, dan petunjuk langkah demi langkah yang ramah pengguna.</p></div></article><article><span>02</span><div><b>Dedicated hotline</b><p>Sediakan WhatsApp darurat bagi staf toko selama 14 hari pertama go-live.</p></div></article><article><span>03</span><div><b>Super-user &amp; retrospektif</b><p>Tempatkan analis di toko saat sibuk; evaluasi kendala setiap hari pukul 17.00 WIB.</p></div></article></div>`
  },
  {
    title: "Digitalisasi & Ancaman Baru",
    eyebrow: "BAGIAN V · SECURITY REQUIREMENTS TO-BE",
    theme: "security-intro",
    body: `<div class="security-intro-copy"><span class="section-chip handoff">ESTAFET PEMBICARA · RISIKO KEAMANAN</span><h2>Otomatisasi membawa<br><em>celah baru.</em></h2><p>Pada As-Is, pencurian data dibatasi oleh tumpukan kertas fisik. Pada To-Be, data terpusat di cloud dan terbuka via internet melalui API.</p><div class="risk-callout"><b>Risiko terpusat</b><span>Satu celah dapat membuat banyak data terpapar.</span></div></div><div class="security-art" aria-hidden="true"><div class="shield"><span>!</span></div><div class="data-orbit orbit-a">API</div><div class="data-orbit orbit-b">CLOUD</div><div class="data-orbit orbit-c">DATA</div><div class="pulse p1"></div><div class="pulse p2"></div><div class="secure-caption">PERLINDUNGAN<br>SEJAK PERANCANGAN</div></div>`
  },
  {
    title: "Anatomi Security Requirements",
    eyebrow: "KONTROL PROTEKSI DATA",
    theme: "security-grid",
    body: `<div class="security-grid-head"><div><span class="section-chip">SPESIFIKASI MODEL TO-BE</span><h2>Keamanan adalah<br><em>rangkaian kontrol.</em></h2></div><div class="security-seal">SEC<br><small>BY DESIGN</small></div></div><div class="security-controls"><article><span class="control-index">01</span><div class="control-icon">◉</div><div><h3>Authentication &amp; SSO</h3><p>Pilih autentikasi sesuai risiko. MFA dapat digunakan untuk akun sensitif; SSO/JWT adalah pilihan arsitektur.</p></div><span class="control-tag">IDENTITAS</span></article><article><span class="control-index">02</span><div class="control-icon">⌑</div><div><h3>RBAC</h3><p>Pisahkan wewenang; pembatalan oleh peran berwenang dicatat alasannya tanpa menghapus jejak transaksi.</p></div><span class="control-tag">AKSES</span></article><article><span class="control-index">03</span><div class="control-icon">⌁</div><div><h3>Data Protection</h3><p>Enkripsi data in-transit dengan TLS 1.3 dan data at-rest dengan AES-256.</p></div><span class="control-tag">DATA</span></article><article><span class="control-index">04</span><div class="control-icon">▤</div><div><h3>Immutable Audit Trail</h3><p>Catat aktivitas kritis pada log terpisah; batasi akses/retensi dan lindungi perubahan. Efektivitas perlu diaudit.</p></div><span class="control-tag">AUDIT</span></article></div>`
  },
  {
    title: "RBAC: Peran, Lane, dan Akses",
    eyebrow: "ROLE-BASED ACCESS CONTROL",
    theme: "rbac",
    body: `<div class="rbac-heading"><span class="section-chip">PRINSIP HAK AKSES TERKECIL</span><h2>Setiap peran melihat<br>yang <em>dibutuhkan saja.</em></h2></div><div class="bpmn-map"><div class="lane-label">BPMN TO-BE<br><small>LANE = ROLE</small></div><div class="lane lane-cashier"><span>ROLE · KASIR</span><div class="task-box">Buat pesanan</div><div class="task-box">Lihat transaksi sendiri</div><div class="no-access">× Laporan laba bersih</div></div><div class="lane lane-supervisor"><span>ROLE · SUPERVISOR</span><div class="task-box">Setujui pembatalan</div><div class="task-box">Catat alasan</div><div class="audit-stamp">JEJAK<br>TERSIMPAN</div></div></div><div class="rbac-footer"><div><b>Least privilege</b><span>Staf hanya mendapat tombol yang diperlukan untuk task-nya.</span></div><div class="permission-key"><i class="allow"></i>Akses sesuai role <i class="deny"></i>Akses dibatasi</div></div>`
  },
  {
    title: "Keamanan API & Webhook",
    eyebrow: "BAGIAN VI · JALUR INTEGRASI",
    theme: "webhook",
    body: `<div class="webhook-copy"><span class="section-chip handoff">ESTAFET PEMBICARA · KONTROL API</span><h2>Jangan percaya<br><em>callback begitu saja.</em></h2><p>Webhook palsu dapat mengirim payload “Status: Paid” agar toko mengirim barang tanpa pembayaran yang sah.</p><div class="fake-message"><span class="warning-dot">!</span><div><small>PAYLOAD TIDAK TERVERIFIKASI</small><b>Status: Paid</b></div><span class="cross">×</span></div></div><div class="webhook-flow"><div class="flow-node">PENYEDIA<br><small>Midtrans</small></div><div class="flow-line"><span>webhook</span><i></i></div><div class="verify-box"><b>VERIFIKASI</b><span>Signature HMAC sesuai dokumentasi penyedia</span><span>Periksa timestamp &amp; duplikasi pesan</span></div><div class="flow-arrow">→</div><div class="flow-node accept">TRANSAKSI<br><small>disetujui</small></div><div class="flow-caption">Server backend memeriksa autentikasi pesan sebelum menyetujui pembayaran.</div></div>`
  },
  {
    title: "Pemulihan & Privasi Data",
    eyebrow: "RESILIENSI · UU PDP",
    theme: "privacy",
    body: `<div class="privacy-columns"><section class="recovery-side"><span class="section-chip">DISASTER RECOVERY</span><h2>Siapkan skenario<br><em>pulih.</em></h2><p>RPO dan RTO menetapkan batas target pemulihan dalam rancangan sistem.</p><div class="recovery-metric"><span>RPO</span><b>≤ 1 jam</b><small>Data yang boleh hilang<br>Backup otomatis berkala</small></div><div class="recovery-metric"><span>RTO</span><b>≤ 30 menit</b><small>Target sistem hidup kembali<br>Cloud cadangan / failover</small></div></section><section class="privacy-side"><span class="section-chip">DATA PRIVACY · UU PDP</span><h2>Batasi data,<br><em>lindungi akses.</em></h2><div class="privacy-rule"><b>01 · Data minimization</b><span>Jangan minta data yang tidak relevan; toko baju tak perlu scan KTP ibu kandung.</span></div><div class="privacy-rule"><b>02 · Data masking</b><span>Tampilkan sesuai peran; contoh nomor telepon: 0812-****-5678.</span></div><div class="privacy-rule"><b>03 · Permintaan penghapusan</b><span>Tangani sesuai aturan, tujuan pemrosesan, dan kewajiban retensi; bukan hapus semua riwayat tanpa pemeriksaan.</span></div></section></div>`
  },
  {
    title: "Matriks Ancaman & Kontrol",
    eyebrow: "REKOMENDASI KEBIJAKAN · PILAR CIA",
    theme: "threats",
    body: `<div class="threats-head"><div><span class="section-chip">KONTROL MENGURANGI RISIKO—BUKAN JAMINAN</span><h2>Petakan ancaman ke<br><em>tujuan kontrol.</em></h2></div><div class="cia-badge"><span>C</span><span>I</span><span>A</span></div></div><div class="threat-table"><div class="threat-row threat-head"><span>KOMPONEN</span><span>ANCAMAN</span><span>KONTROL YANG DIUSULKAN</span><span>CIA</span></div><div class="threat-row"><b>Portal web checkout</b><span>Brute-force kata sandi</span><span>Rate limit (maks. 5 percobaan) + Google reCAPTCHA</span><i class="cia-label c">C · Confidentiality</i></div><div class="threat-row"><b>Callback webhook bank</b><span>MITM / pemalsuan pesan</span><span>TLS tervalidasi + autentikasi pesan sesuai penyedia + pencegahan replay</span><i class="cia-label i">I · Integrity</i></div><div class="threat-row"><b>Cloud server PostgreSQL</b><span>Crash saat promo serentak</span><span>Atur kapasitas, antrean terukur, pemantauan, dan uji beban</span><i class="cia-label a">A · Availability</i></div></div><div class="threat-foot"><span>CONFIDENTIALITY</span><span>INTEGRITY</span><span>AVAILABILITY</span></div>`
  },
  {
    title: "Simulasi 1 · TELOS",
    eyebrow: "LATIHAN INTERAKTIF · PASANGKAN",
    theme: "game",
    body: `<div class="game-intro"><div><span class="section-chip">UJI REFLEKS KELAYAKAN</span><h2>Pertanyaan ini<br>menguji pilar <em>mana?</em></h2></div><p>Pilih kartu pertanyaan, lalu pilih dimensi TELOS. Bisa juga seret kartu ke jawaban.</p></div><div class="game-board" data-game="telos"><div class="game-column"><h3><span>01</span> PERTANYAAN UJI</h3><div class="game-items" data-items></div></div><div class="game-column answers"><h3><span>02</span> DIMENSI TELOS</h3><div class="game-targets" data-targets></div></div></div><div class="game-feedback" aria-live="polite">Cocokkan semua 5 kartu untuk menuntaskan tantangan.</div><button class="text-button game-reset" data-reset>↻ Ulangi permainan</button>`
  },
  {
    title: "Simulasi 2 · Kontrol Keamanan",
    eyebrow: "LATIHAN INTERAKTIF · RISIKO & MITIGASI",
    theme: "game game-security",
    body: `<div class="game-intro"><div><span class="section-chip">UJI KETEPATAN KONTROL</span><h2>Pasangkan celah<br>dengan <em>mitigasinya.</em></h2></div><p>Pilih kontrol dan risiko secara bergantian, atau seret kontrol ke risiko yang sesuai.</p></div><div class="game-board" data-game="security"><div class="game-column"><h3><span>01</span> CELAH / ANCAMAN</h3><div class="game-targets" data-targets></div></div><div class="game-column answers"><h3><span>02</span> KONTROL KEAMANAN</h3><div class="game-items" data-items></div></div></div><div class="game-feedback" aria-live="polite">Kontrol yang tepat membantu mengurangi risiko; efektivitas tetap perlu diuji.</div><button class="text-button game-reset" data-reset>↻ Ulangi permainan</button>`
  },
  {
    title: "Kuis Formatif · Evaluasi & Keamanan",
    eyebrow: "4 SOAL · PILIH, KIRIM, PELAJARI",
    theme: "quiz",
    body: `<div class="quiz-shell" id="quizRoot"><div class="quiz-top"><div><span class="section-chip">PERTEMUAN 12</span><h2>Periksa <em>pemahamanmu.</em></h2></div><div class="quiz-count"><b data-quiz-count>1</b><span> / 4</span></div></div><div class="quiz-progress"><i data-quiz-progress></i></div><div class="quiz-question" data-quiz-question></div><div class="quiz-options" data-quiz-options></div><div class="quiz-explanation" data-quiz-explanation hidden></div><div class="quiz-actions"><span class="quiz-hint" data-quiz-hint>Pilih satu jawaban, lalu kirim.</span><button class="primary-button" data-quiz-submit disabled>Kirim jawaban <span>→</span></button></div><div class="quiz-result" data-quiz-result hidden></div></div>`
  },
  {
    title: "Bab 5 & Penutup",
    eyebrow: "RANGKUMAN · PERSIAPAN PERTEMUAN 13",
    theme: "closing",
    body: `<div class="closing-left"><span class="section-chip">CHECKLIST LAPORAN AKHIR</span><h2>Ubah evaluasi<br>menjadi <em>rekomendasi.</em></h2><div class="chapter-list"><article><span>5.1</span><div><b>Analisis Kelayakan TELOS</b><small>Teknis, biaya/manfaat, hukum, jadwal</small></div><i>✓</i></article><article><span>5.2</span><div><b>Manajemen Perubahan SDM</b><small>Pelatihan, cut-over, resistensi</small></div><i>✓</i></article><article><span>5.3</span><div><b>Security Requirements</b><small>RBAC, enkripsi, mitigasi API/jaringan</small></div><i>✓</i></article><article><span>5.4</span><div><b>Executive Summary</b><small>Proposal aksi untuk pimpinan organisasi</small></div><i>✓</i></article></div></div><div class="closing-right"><div class="closing-seal">P12<span>→</span>P13</div><p>To-Be yang hebat layak secara teknis dan finansial, diterima karyawan, serta terlindungi dari celah keamanan.</p><div class="next-session"><small>BERIKUTNYA</small><b>Finalisasi laporan Bab 1–5</b><span>Lalu pitching solusi di hadapan manajemen</span></div><strong>Terima kasih!</strong><small>Silakan lanjutkan diskusi dan asistensi proyek.</small></div>`
  }
];
