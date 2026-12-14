import { useState } from "react";

const jenisList = [
  { id: "proposal", label: "Sidang Proposal", ikon: "📄" },
  { id: "sidang-akhir", label: "Sidang Akhir", ikon: "🎓" },
  { id: "sidang-tutup", label: "Sidang Tutup", ikon: "🔒" },
];

const kosong = { nama: "", nim: "", judul: "", pembimbing: "", hp: "" };

export default function FormPendaftaran() {
  const [form, setForm] = useState(kosong);
  const [jenis, setJenis] = useState("proposal");
  const [pesan, setPesan] = useState(null);
  const [kirim, setKirim] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setKirim(true);
    setPesan(null);
    try {
      const res = await fetch(`http://localhost:5000/api/pendaftaran/${jenis}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const hasil = await res.json();
      if (!res.ok) throw new Error(hasil.message);

      setPesan({ tipe: "sukses", teks: "✅ " + hasil.message });
      setForm(kosong);
    } catch (err) {
      const teks =
        err.message === "Failed to fetch"
          ? "Tidak dapat terhubung ke server. Pastikan backend sudah berjalan."
          : err.message;
      setPesan({ tipe: "error", teks: "❌ " + teks });
    } finally {
      setKirim(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="label">Jenis Pendaftaran</label>
      <div className="jenis-pilihan">
        {jenisList.map((j) => (
          <button
            type="button"
            key={j.id}
            className={`jenis ${jenis === j.id ? "aktif" : ""}`}
            onClick={() => setJenis(j.id)}
          >
            <span>{j.ikon}</span>
            {j.label}
          </button>
        ))}
      </div>

      <div className="form-row">
        <div>
          <label className="label">Nama Lengkap</label>
          <input name="nama" placeholder="Contoh: Ahmad Fauzi" value={form.nama} onChange={handleChange} />
        </div>
        <div>
          <label className="label">NIM</label>
          <input name="nim" placeholder="Contoh: 2201001" value={form.nim} onChange={handleChange} />
        </div>
      </div>

      <div>
        <label className="label">Judul</label>
        <input name="judul" placeholder="Judul proposal / skripsi" value={form.judul} onChange={handleChange} />
      </div>

      <div className="form-row">
        <div>
          <label className="label">Dosen Pembimbing (opsional)</label>
          <input name="pembimbing" placeholder="Nama dosen pembimbing" value={form.pembimbing} onChange={handleChange} />
        </div>
        <div>
          <label className="label">No. HP (opsional)</label>
          <input name="hp" placeholder="08xxxxxxxxxx" value={form.hp} onChange={handleChange} />
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={kirim}>
        {kirim ? "Mengirim..." : "Kirim Pendaftaran"}
      </button>

      {pesan && <div className={`pesan ${pesan.tipe}`}>{pesan.teks}</div>}
    </form>
  );
}