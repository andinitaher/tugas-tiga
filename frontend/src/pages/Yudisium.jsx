import useFetch from "../components/useFetch";
import Loading from "../components/Loading";
import PageLayout from "../components/PageLayout";

export default function Yudisium() {
  const { data, loading, error } = useFetch("http://localhost:5000/api/yudisium");

  return (
    <PageLayout judul="🏅 Yudisium" deskripsi="Jadwal dan persyaratan kelulusan program studi">
      {loading && <Loading />}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <>
          <div className="cta yud-info">
            <div>
              <h2>{data.periode}</h2>
              <p>📅 {data.tanggal} &nbsp;·&nbsp; 📍 {data.lokasi}</p>
            </div>
          </div>

          <div className="grid grid-2 yud-grid">
            <section className="card">
              <h3 className="card-title">🗓️ Jadwal Kegiatan</h3>
              <ul className="timeline">
                {data.jadwal.map((j, i) => (
                  <li key={i}>
                    <strong>{j.tanggal}</strong>
                    <span>{j.kegiatan}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="card">
              <h3 className="card-title">✅ Persyaratan</h3>
              <ul className="checklist">
                {data.persyaratan.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </PageLayout>
  );
}