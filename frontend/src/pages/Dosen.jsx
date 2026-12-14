import { useState } from "react";
import useFetch from "../components/useFetch";
import Loading from "../components/Loading";
import PageLayout from "../components/PageLayout";

const inisial = (nama) =>
  nama
    .replace(/^(Dr\.|Prof\.)\s*/, "")
    .split(" ")
    .slice(0, 2)
    .map((k) => k[0])
    .join("");

export default function Dosen() {
  const { data, loading, error } = useFetch("http://localhost:5000/api/dosen");
  const [cari, setCari] = useState("");

  const hasil = data.filter(
    (d) =>
      d.nama.toLowerCase().includes(cari.toLowerCase()) ||
      d.bidang.toLowerCase().includes(cari.toLowerCase())
  );

  return (
    <PageLayout judul="👨‍🏫 Dosen" deskripsi="Tenaga pengajar program studi beserta bidang keahliannya">
      {loading && <Loading />}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <>
          <input
            type="text"
            className="search"
            placeholder="🔍 Cari nama atau bidang keahlian..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
          />
          {hasil.length === 0 && <p className="kosong">Dosen tidak ditemukan</p>}
          <div className="grid grid-3">
            {hasil.map((d) => (
              <article className="card dosen-card" key={d.id}>
                <div className="avatar">{inisial(d.nama)}</div>
                <h3>{d.nama}</h3>
                <span className="badge badge-akademik">{d.jabatan}</span>
                <p className="bidang">📚 {d.bidang}</p>
                <a className="email" href={`mailto:${d.email}`}>✉️ {d.email}</a>
              </article>
            ))}
          </div>
        </>
      )}
    </PageLayout>
  );
}