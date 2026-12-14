export default function PageLayout({ judul, deskripsi, children }) {
  return (
    <>
      <section className="page-banner">
        <h1>{judul}</h1>
        {deskripsi && <p>{deskripsi}</p>}
      </section>
      <main className="page">{children}</main>
    </>
  );
}