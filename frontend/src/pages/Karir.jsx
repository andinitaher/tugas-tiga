import { useState } from "react";
import useFetch from "../components/useFetch";
import Loading from "../components/Loading";
import PageLayout from "../components/PageLayout";

export default function Karir() {
  const { data, loading, error } = useFetch("http://localhost:5000/api/karir");
  const [cari, setCari] = useState("");

  const hasil = data.filter(
    (k) =>
      k.posisi.toLowerCase().includes(cari.toLowerCase()) ||
      k.perusahaan.toLowerCase().includes(cari.toLowerCase())
  );

  return (
    <PageLayout judul="💼 Karir" deskripsi="Lowongan kerja dan magang untuk mahasiswa dan alumni">
      {loading && <Loading />}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <>
          <input
            type="text"
            className="search"
            placeholder="🔍 Cari berdasarkan posisi atau perusahaan..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
          />
          <p className="hasil-info">{hasil.length} lowongan ditemukan</p>
          {hasil.length === 0 && <p className="kosong">Tidak ditemukan</p>}

          <div className="grid grid-2">
            {hasil.map((k) => (
              <article className="card job-card" key={k.id}>
                <div className="job-logo">{k.perusahaan.replace("PT ", "")[0]}</div>
                <div className="job-body">
                  <h3>{k.posisi}</h3>
                  <p className="job-company">{k.perusahaan}</p>
                  <div className="tags">
                    <span className="tag">📍 {k.lokasi}</span>
                    <span className="tag">⏱ {k.tipe}</span>
                    <span className="tag">💰 {k.gaji}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </PageLayout>
  );
}