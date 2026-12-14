import { useState } from "react";
import useFetch from "../components/useFetch";
import Loading from "../components/Loading";
import PageLayout from "../components/PageLayout";
import BeritaCard from "../components/BeritaCard";

export default function Berita() {
  const { data, loading, error } = useFetch("http://localhost:5000/api/berita");
  const [kategori, setKategori] = useState("Semua");

  const daftarKategori = ["Semua", ...new Set(data.map((b) => b.kategori))];
  const hasil =
    kategori === "Semua" ? data : data.filter((b) => b.kategori === kategori);

  return (
    <PageLayout judul="📰 Berita" deskripsi="Kabar, kegiatan, dan prestasi terbaru program studi">
      {loading && <Loading />}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <>
          <div className="chips">
            {daftarKategori.map((k) => (
              <button
                key={k}
                className={`chip ${kategori === k ? "aktif" : ""}`}
                onClick={() => setKategori(k)}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="grid grid-3">
            {hasil.map((b) => (
              <BeritaCard key={b.id} berita={b} />
            ))}
          </div>
        </>
      )}
    </PageLayout>
  );
}