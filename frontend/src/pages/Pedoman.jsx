import useFetch from "../components/useFetch";
import Loading from "../components/Loading";
import PageLayout from "../components/PageLayout";

export default function Pedoman() {
  const { data, loading, error } = useFetch("http://localhost:5000/api/pedoman");

  return (
    <PageLayout judul="📘 Pedoman" deskripsi="Panduan akademik, penulisan skripsi, dan template laporan">
      {loading && <Loading />}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <div className="grid grid-2">
          {data.map((p) => (
            <article className="card doc-card" key={p.id}>
              <div className="doc-icon">{p.ikon}</div>
              <div>
                <h3>{p.judul}</h3>
                <p>{p.deskripsi}</p>
                <span className="tag">{p.info}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </PageLayout>
  );
}