import PageLayout from "../components/PageLayout";
import FormPendaftaran from "../components/FormPendaftaran";

const alur = [
  "Pilih jenis pendaftaran",
  "Isi data diri dan judul",
  "Klik Kirim Pendaftaran",
  "Tunggu konfirmasi dari admin prodi",
];

export default function Pendaftaran() {
  return (
    <PageLayout judul="📝 Pendaftaran Sidang" deskripsi="Daftar sidang proposal, sidang akhir, atau sidang tutup secara online">
      <div className="daftar-layout">
        <div className="card">
          <FormPendaftaran />
        </div>

        <aside className="card">
          <h3 className="card-title">📌 Alur Pendaftaran</h3>
          <ol className="alur">
            {alur.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ol>
          <div className="catatan">
            Pastikan NIM dan judul sudah benar sebelum mengirim.
          </div>
        </aside>
      </div>
    </PageLayout>
  );
}