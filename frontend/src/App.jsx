import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Beranda from "./pages/Beranda";
import Dosen from "./pages/Dosen";
import Berita from "./pages/Berita";
import Karir from "./pages/Karir";
import Pedoman from "./pages/Pedoman";
import Yudisium from "./pages/Yudisium";
import Pendaftaran from "./pages/Pendaftaran";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/dosen" element={<Dosen />} />
        <Route path="/berita" element={<Berita />} />
        <Route path="/karir" element={<Karir />} />
        <Route path="/pedoman" element={<Pedoman />} />
        <Route path="/yudisium" element={<Yudisium />} />
        <Route path="/pendaftaran" element={<Pendaftaran />} />
      </Route>
    </Routes>
  );
}