import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

export default function Layout() {
  const { pathname } = useLocation();

  // otomatis ke atas saat pindah halaman
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="brand">
            🎓 Portal Prodi
          </Link>
          <nav className="nav-links">
            <NavLink to="/" end>Beranda</NavLink>
            <NavLink to="/dosen">Dosen</NavLink>
            <NavLink to="/berita">Berita</NavLink>
            <NavLink to="/karir">Karir</NavLink>
            <NavLink to="/pedoman">Pedoman</NavLink>
            <NavLink to="/yudisium">Yudisium</NavLink>
            <NavLink to="/pendaftaran" className="nav-cta">Daftar</NavLink>
          </nav>
        </div>
      </header>

      <Outlet />

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <strong>🎓 Portal Program Studi</strong>
            <p>Informasi akademik, karir, dan pendaftaran sidang dalam satu tempat.</p>
          </div>
          <div>
            <strong>Kontak</strong>
            <p>prodi@kampus.ac.id</p>
            <p>Senin - Jumat, 08.00 - 16.00</p>
          </div>
        </div>
        <div className="footer-copy">© 2026 Portal Program Studi · Tugas 3 React + Backend</div>
      </footer>
    </>
  );
}