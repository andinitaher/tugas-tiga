const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ====== DATA PENDAFTARAN (disimpan di array) ======
const pendaftaran = {
  proposal: [],
  "sidang-akhir": [],
  "sidang-tutup": [],
};

// POST /api/pendaftaran/proposal | sidang-akhir | sidang-tutup
Object.keys(pendaftaran).forEach((jenis) => {
  app.post(`/api/pendaftaran/${jenis}`, (req, res) => {
    const { nama, nim, judul, pembimbing, hp } = req.body;

    if (!nama || !nim || !judul) {
      return res
        .status(400)
        .json({ message: "Nama, NIM, dan judul wajib diisi" });
    }

    pendaftaran[jenis].push({
      id: Date.now(),
      nama,
      nim,
      judul,
      pembimbing: pembimbing || "-",
      hp: hp || "-",
    });

    res.status(201).json({
      message: `Pendaftaran ${jenis.replace("-", " ")} atas nama ${nama} berhasil dikirim`,
    });
  });
});

// untuk pengecekan data yang masuk
app.get("/api/pendaftaran", (req, res) => res.json(pendaftaran));

// ====== DOSEN ======
app.get("/api/dosen", (req, res) => {
  res.json([
    { id: 1, nama: "Dr. Budi Santoso, M.Kom", jabatan: "Ketua Program Studi", bidang: "Kecerdasan Buatan", email: "budi.santoso@kampus.ac.id" },
    { id: 2, nama: "Siti Aminah, M.T.", jabatan: "Sekretaris Program Studi", bidang: "Rekayasa Perangkat Lunak", email: "siti.aminah@kampus.ac.id" },
    { id: 3, nama: "Andi Wijaya, M.Cs.", jabatan: "Dosen Tetap", bidang: "Jaringan Komputer", email: "andi.wijaya@kampus.ac.id" },
    { id: 4, nama: "Dewi Lestari, M.Kom", jabatan: "Dosen Tetap", bidang: "Basis Data", email: "dewi.lestari@kampus.ac.id" },
    { id: 5, nama: "Rahmat Hidayat, M.T.", jabatan: "Dosen Tetap", bidang: "Keamanan Siber", email: "rahmat.hidayat@kampus.ac.id" },
    { id: 6, nama: "Putri Maharani, M.Sc.", jabatan: "Dosen Tetap", bidang: "Data Science", email: "putri.maharani@kampus.ac.id" },
  ]);
});

// ====== BERITA ======
app.get("/api/berita", (req, res) => {
  res.json([
    { id: 1, judul: "Pendaftaran Sidang Proposal Semester Genap Dibuka", kategori: "Akademik", tanggal: "10 Desember 2026", ringkasan: "Mahasiswa semester akhir dapat mendaftar sidang proposal mulai pekan ini melalui portal pendaftaran." },
    { id: 2, judul: "Seminar Nasional Teknologi Informasi 2026", kategori: "Kegiatan", tanggal: "5 Desember 2026", ringkasan: "Seminar menghadirkan pembicara dari industri dan akademisi dengan tema transformasi digital." },
    { id: 3, judul: "Program Studi Raih Akreditasi Baik Sekali", kategori: "Prestasi", tanggal: "28 November 2026", ringkasan: "Hasil asesmen lapangan menempatkan program studi pada peringkat Baik Sekali." },
    { id: 4, judul: "Mahasiswa Juara 1 Lomba Pemrograman Tingkat Nasional", kategori: "Prestasi", tanggal: "20 November 2026", ringkasan: "Tim mahasiswa berhasil menyisihkan puluhan tim dari berbagai perguruan tinggi." },
    { id: 5, judul: "Workshop Pengembangan Aplikasi Web Modern", kategori: "Kegiatan", tanggal: "12 November 2026", ringkasan: "Peserta belajar membangun aplikasi dengan React dan REST API secara langsung." },
    { id: 6, judul: "Kerja Sama dengan Industri untuk Program Magang", kategori: "Akademik", tanggal: "3 November 2026", ringkasan: "Kerja sama baru membuka kesempatan magang bagi mahasiswa semester 6 ke atas." },
  ]);
});

// ====== KARIR ======
app.get("/api/karir", (req, res) => {
  res.json([
    { id: 1, posisi: "Frontend Developer", perusahaan: "PT Maju Jaya", lokasi: "Jakarta", tipe: "Full Time", gaji: "Rp 7 - 10 juta" },
    { id: 2, posisi: "Backend Developer", perusahaan: "PT Teknologi Nusantara", lokasi: "Bandung", tipe: "Full Time", gaji: "Rp 8 - 12 juta" },
    { id: 3, posisi: "UI/UX Designer", perusahaan: "PT Kreatif Digital", lokasi: "Yogyakarta", tipe: "Kontrak", gaji: "Rp 6 - 9 juta" },
    { id: 4, posisi: "Data Analyst", perusahaan: "PT Maju Jaya", lokasi: "Jakarta", tipe: "Full Time", gaji: "Rp 8 - 11 juta" },
    { id: 5, posisi: "Mobile Developer", perusahaan: "PT Aplikasi Kita", lokasi: "Surabaya", tipe: "Full Time", gaji: "Rp 7 - 11 juta" },
    { id: 6, posisi: "IT Support Intern", perusahaan: "PT Teknologi Nusantara", lokasi: "Bandung", tipe: "Magang", gaji: "Rp 2 - 3 juta" },
  ]);
});

// ====== PEDOMAN ======
app.get("/api/pedoman", (req, res) => {
  res.json([
    { id: 1, judul: "Pedoman Penulisan Skripsi", deskripsi: "Format, sistematika, dan tata cara penulisan skripsi.", ikon: "📕", info: "PDF · 2 MB" },
    { id: 2, judul: "Pedoman Sidang Proposal", deskripsi: "Syarat, alur, dan penilaian sidang proposal.", ikon: "📗", info: "PDF · 1 MB" },
    { id: 3, judul: "Pedoman Sidang Akhir", deskripsi: "Ketentuan pelaksanaan dan penilaian sidang akhir.", ikon: "📘", info: "PDF · 1,5 MB" },
    { id: 4, judul: "Pedoman Kerja Praktik", deskripsi: "Panduan pelaksanaan dan pelaporan kerja praktik.", ikon: "📙", info: "PDF · 1 MB" },
    { id: 5, judul: "Pedoman Akademik", deskripsi: "Aturan perkuliahan, ujian, dan kelulusan.", ikon: "📓", info: "PDF · 3 MB" },
    { id: 6, judul: "Template Laporan", deskripsi: "Contoh format laporan siap pakai untuk mahasiswa.", ikon: "📔", info: "DOCX · 500 KB" },
  ]);
});

// ====== YUDISIUM (berupa 1 objek) ======
app.get("/api/yudisium", (req, res) => {
  res.json({
    periode: "Periode Februari 2027",
    tanggal: "20 Februari 2027",
    lokasi: "Aula Utama Kampus",
    jadwal: [
      { tanggal: "5 - 15 Januari 2027", kegiatan: "Pengajuan berkas yudisium" },
      { tanggal: "18 - 22 Januari 2027", kegiatan: "Verifikasi berkas oleh admin prodi" },
      { tanggal: "1 Februari 2027", kegiatan: "Pengumuman peserta yudisium" },
      { tanggal: "20 Februari 2027", kegiatan: "Pelaksanaan yudisium" },
    ],
    persyaratan: [
      "Telah menyelesaikan seluruh mata kuliah (144 SKS)",
      "IPK minimal 2,75",
      "Lulus sidang akhir dan revisi sudah disetujui",
      "Bebas pustaka dan bebas administrasi keuangan",
      "Menyerahkan skripsi (hardcopy dan softcopy)",
      "Fotokopi ijazah terakhir dan pas foto 3x4",
    ],
  });
});

app.listen(5000, () => console.log("Server jalan di port 5000"));