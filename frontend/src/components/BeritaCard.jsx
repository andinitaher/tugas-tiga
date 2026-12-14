export default function BeritaCard({ berita }) {
  return (
    <article className="card news-card">
      <div className="news-top">
        <span className={`badge badge-${berita.kategori.toLowerCase()}`}>
          {berita.kategori}
        </span>
        <span className="news-date">📅 {berita.tanggal}</span>
      </div>
      <h3>{berita.judul}</h3>
      <p>{berita.ringkasan}</p>
    </article>
  );
}