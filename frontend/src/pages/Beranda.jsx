import { Link } from "react-router-dom";
import useFetch from "../components/useFetch";
import Loading from "../components/Loading";
import BeritaCard from "../components/BeritaCard";

const menu = [
  { to: "/dosen", ikon: "👨‍🏫", judul: "Dosen", ket: "Kenali dosen pengajar dan bidang keahliannya" },
  { to: "/berita", ikon: "📰", judul: "Berita", ket: "Kabar dan kegiatan terbaru program studi" },
  { to: "/karir", ikon: "💼", judul: "Karir", ket: "Lowongan kerja dan magang untuk lulusan" },
  { to: "/pedoman", ikon: "📘", judul: "Pedoman", ket: "Panduan akademik, skripsi, dan template" },
  { to: "/yudisium", ikon: "🏅", judul: "Yudisium", ket: "Jadwal dan persyaratan kelulusan" },
  { to: "/pendaftaran", ikon: "📝", judul: "Pendaftaran", ket: "Daftar sidang proposal dan sidang akhir" },
];

const statistik = [
  { angka: "6", label: "Dosen Pengajar" },
  { angka: "450+", label: "Mahasiswa Aktif" },
  { angka: "1.200+", label: "Alumni" },
  { angka: "A", label: "Akreditasi" },
];

export default function Beranda() {
  const { data, loading, error } = useFetch("http://localhost:5000/api/berita");

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <span className="hero-tag">🎓 Program Studi Teknologi Informasi</span>
          <h1>Selamat Datang di Portal Program Studi</h1>
          <p>
            Semua informasi akademik ada di sini: dosen, berita, karir,
            pedoman, yudisium, dan pendaftaran sidang.
          </p>
          <div className="hero-btns">
            <Link to="/pendaftaran" className="btn btn-light">Daftar Sidang</Link>
            <Link to="/pedoman" className="btn btn-outline">Lihat Pedoman</Link>
          </div>
        </div>
      </section>

      {/* STATISTIK */}
      <div className="stats">
        {statistik.map((s) => (
          <div className="stat" key={s.label}>
            <strong>{s.angka}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      {/* MENU */}
      <section className="section">
        <h2 className="section-title">Menu Layanan</h2>
        <p className="section-sub">Pilih layanan yang kamu butuhkan</p>
        <div className="grid grid-3">
          {menu.map((m) => (
            <Link key={m.to} to={m.to} className="card menu-card">
              <span className="menu-icon">{m.ikon}</span>
              <h3>{m.judul}</h3>
              <p>{m.ket}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* BERITA TERBARU */}
      <section className="section">
        <div className="section-head">
          <div>
            <h2 className="section-title">Berita Terbaru</h2>
            <p className="section-sub">Kabar terkini dari program studi</p>
          </div>
          <Link to="/berita" className="link-more">Lihat semua →</Link>
        </div>

        {loading && <Loading />}
        {error && <p className="error">Error: {error}</p>}
        {!loading && !error && (
          <div className="grid grid-3">
            {data.slice(0, 3).map((b) => (
              <BeritaCard key={b.id} berita={b} />
            ))}
          </div>
        )}
      </section>

      {/* AJAKAN DAFTAR */}
      <section className="section">
        <div className="cta">
          <div>
            <h2>Siap mendaftar sidang?</h2>
            <p>Isi formulir online dalam beberapa menit, tanpa antre.</p>
          </div>
          <Link to="/pendaftaran" className="btn btn-light">Daftar Sekarang</Link>
        </div>
      </section>
    </>
  );
}