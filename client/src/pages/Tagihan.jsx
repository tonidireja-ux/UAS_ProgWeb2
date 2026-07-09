import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../axios";
import "../styles/tagihan.css";

const daftarBulan = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function Tagihan() {
  // ==========================
  // State
  // ==========================
  const [form, setForm] = useState({
    pelangganId: "",
    bulan: "",
    tahun: new Date().getFullYear(),
    jatuhTempo: "",
  });

  const [pelanggan, setPelanggan] = useState([]);
  const [data, setData] = useState([]);

  const [paket, setPaket] = useState("");
  const [harga, setHarga] = useState(0);

  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  

  // ==========================
  // Helper
  // ==========================
  const formatRupiah = (angka) => {
    return `Rp ${Number(angka || 0).toLocaleString("id-ID")}`;
  };

  const formatTanggal = (tanggal) => {
    if (!tanggal) return "-";
    return tanggal.substring(0, 10);
  };

  // ==========================
  // Load Data Pelanggan
  // ==========================
  const fetchPelanggan = async () => {
    try {
      const res = await api.get("/pelanggan");
      setPelanggan(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Load Data Tagihan
  // ==========================
  const fetchTagihan = async () => {
    try {
      const res = await api.get("/tagihan");
      setData(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // Load Semua Data
  // ==========================
  const loadData = async () => {
    await fetchPelanggan();
    await fetchTagihan();
  };

  // ==========================
  // Pertama Kali Dibuka
  // ==========================
  useEffect(() => {
    loadData();
  }, []);

  // ==========================
  // Handle Input
  // ==========================
  const handleChange = ({ target }) => {
    setForm((prev) => ({
      ...prev,
      [target.name]: target.value,
    }));
  };

  // ==========================
  // Pilih Pelanggan
  // ==========================
  const handlePelangganChange = ({ target }) => {
  const value = target.value;

  // Jika memilih Semua Pelanggan
  if (value === "") {
    setForm((prev) => ({
      ...prev,
      pelangganId: "",
    }));

    setPaket("Semua Paket");
    setHarga(0);

    return;
  }

  const pelangganId = Number(value);

  const pilih = pelanggan.find(
    (item) => item.id === pelangganId
  );

  setForm((prev) => ({
    ...prev,
    pelangganId,
  }));

  setPaket(pilih?.paket?.nama || "-");
  setHarga(pilih?.paket?.harga || 0);
};

  // ==========================
  // Reset Form
  // ==========================
  const resetForm = () => {
    setForm({
      pelangganId: "",
      bulan: "",
      tahun: new Date().getFullYear(),
      jatuhTempo: "",
    });

    setPaket("");
    setHarga(0);
    setEditId(null);
  };

  // ==========================
  // Simpan / Update
  // ==========================
  const handleSubmit = async () => {
    const payload = {
      pelangganId: Number(form.pelangganId),
      bulan: form.bulan,
      tahun: Number(form.tahun),
      jatuhTempo: form.jatuhTempo,
    };

    if (
  form.pelangganId === "" ||
  !payload.bulan ||
  !payload.tahun ||
  !payload.jatuhTempo
) {
      alert("Semua data harus diisi.");
      return;
    }

    try {
      setLoading(true);

      if (editId) {
        await api.put(`/tagihan/${editId}`, payload);
      } else {
        await api.post("/tagihan", payload);
      }

      await fetchTagihan();
      resetForm();

      alert(
        editId
          ? "Tagihan berhasil diperbarui."
          : "Tagihan berhasil disimpan."
      );
    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.message ||
          "Gagal menyimpan data."
      );
    } finally {
      setLoading(false);
    }
  };


  
// ==========================
// Generate Tagihan Semua Pelanggan
// ==========================
const handleGenerateSemua = async () => {
  if (!form.bulan || !form.tahun || !form.jatuhTempo) {
    alert("Bulan, Tahun dan Jatuh Tempo wajib diisi.");
    return;
  }

  if (!window.confirm("Generate tagihan untuk semua pelanggan?")) {
    return;
  }

  try {
    setLoading(true);

    const res = await api.post("/tagihan/generate", {
      bulan: form.bulan,
      tahun: Number(form.tahun),
      jatuhTempo: form.jatuhTempo,
    });

    await fetchTagihan();

    alert(res.data.message);

    resetForm();
  } catch (err) {
    console.log(err);

    alert(
      err.response?.data?.message ||
      "Gagal generate tagihan."
    );
  } finally {
    setLoading(false);
  }
};

  // ==========================
  // Edit
  // ==========================
  const handleEdit = (item) => {
    setEditId(item.id);

    setForm({
      pelangganId: item.pelangganId,
      bulan: item.bulan,
      tahun: item.tahun,
      jatuhTempo: formatTanggal(item.jatuhTempo),
    });

    setPaket(item.pelanggan?.paket?.nama || "");
    setHarga(item.total);
  };

  // ==========================
  // Hapus
  // ==========================
  const handleDelete = async (id) => {
    const konfirmasi = window.confirm(
      "Yakin ingin menghapus tagihan ini?"
    );

    if (!konfirmasi) return;

    try {
      await api.delete(`/tagihan/${id}`);

      await fetchTagihan();

      alert("Data berhasil dihapus.");
    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.message ||
          "Gagal menghapus data."
      );
    }
  };
  return (
  <div
    className="container-fluid"
    style={{
      height: "100vh",
      overflow: "hidden",
    }}
  >

      {/* ==========================
          Judul
      ========================== */}
      <div className="bg-primary text-white py-1 px-1 rounded mb-0">
     <h2 className="mb-0 fs-6">Data Tagihan</h2>
   </div>

      {/* ==========================
          Form
      ========================== */}
      <div className="card shadow-sm mb-1">
        <div className="card-body">

          <div className="row g-1">

            {/* Pelanggan */}
            <div className="col-md-3">
              <label className="form-label">
                Pelanggan
              </label>

              <select
                className="form-select"
                name="pelangganId"
                value={form.pelangganId}
                onChange={handlePelangganChange}
                >
                <option value="">-- Semua Pelanggan --</option>

                {pelanggan.map((item) => (
                  <option
                    key={item.id}
                    value={item.id}
                  >
                    {item.nama}
                  </option>
                ))}
              </select>
            </div>

            {/* Bulan */}
            <div className="col-md-3">
              <label className="form-label">
                Bulan
              </label>

              <select
                className="form-select"
                name="bulan"
                value={form.bulan}
                onChange={handleChange}
              >
                <option value="">
                  -- Pilih Bulan --
                </option>

                {daftarBulan.map((bulan) => (
                  <option
                    key={bulan}
                    value={bulan}
                  >
                    {bulan}
                  </option>
                ))}
              </select>
            </div>

            {/* Tahun */}
            <div className="col-md-2">
              <label className="form-label">
                Tahun
              </label>

              <input
                type="number"
                className="form-control"
                name="tahun"
                value={form.tahun}
                onChange={handleChange}
              />
            </div>

            {/* Jatuh Tempo */}
            <div className="col-md-3">
              <label className="form-label">
                Jatuh Tempo
              </label>

              <input
                type="date"
                className="form-control"
                name="jatuhTempo"
                value={form.jatuhTempo}
                onChange={handleChange}
              />
            </div>

          </div>

          <hr />

          <div className="row">

            {/* Paket */}
            <div className="col-md-6">
              <label className="form-label">
                Paket
              </label>

              <div className="border rounded bg-light p-1">
                {paket || "Semua Paket"}
              </div>
            </div>

            {/* Total */}
            <div className="col-md-6">
              <label className="form-label">
                Total Tagihan
              </label>

              <div className="border rounded bg-light p-0 fw-bold">
                {form.pelangganId
  ? formatRupiah(harga)
  : "Otomatis sesuai paket pelanggan"}
              </div>
            </div>

          </div>

          {/* Tombol */}
<div className="d-flex justify-content-between align-items-center mt-1">

  <button
  className="btn btn-primary btn-sm py-0 px-1"
  style={{ height: "28px", lineHeight: "1" }}
  onClick={handleGenerateSemua}
  disabled={loading}
>
  Generate Semua
</button>

  <div className="d-flex gap-1">

    <button
  className={`btn btn-sm py-0 px-1 ${
    editId ? "btn-warning" : "btn-success"
  }`}
  style={{ height: "28px", lineHeight: "1" }}
  onClick={handleSubmit}
  disabled={loading}
>
  {loading
    ? "Memproses..."
    : editId
    ? "Update"
    : "Simpan"}
</button>

<button
  className="btn btn-secondary btn-sm py-0 px-3"
  style={{ height: "28px", lineHeight: "1" }}
  onClick={resetForm}
  disabled={loading}
>
  Batal
</button>

  </div>

</div>

{/* Penutup card-body */}
</div>

{/* Penutup card */}
</div>

{/* ==========================
    Tabel Tagihan
========================== */}
<div className="card shadow-sm">
  <div className="card-body">

    <h5 className="mb-1">Daftar Tagihan</h5>

    <div className="table-scroll">

      <table className="table table-bordered table-hover ">

        <thead className="table-primary sticky-top">
          <tr>
            <th>No</th>
            <th>Nama Pelanggan</th>
            <th>Paket</th>
            <th>Bulan</th>
            <th>Tahun</th>
            <th>Jatuh Tempo</th>
            <th>Total</th>
            <th>Status</th>
            <th width="170">Aksi</th>
          </tr>
        </thead>

        <tbody>

          {data.length === 0 ? (
            <tr>
              <td colSpan="9" className="text-center">
                Belum ada data tagihan.
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.pelanggan?.nama}</td>
                <td>{item.pelanggan?.paket?.nama}</td>
                <td>{item.bulan}</td>
                <td>{item.tahun}</td>
                <td>{formatTanggal(item.jatuhTempo)}</td>
                <td>{formatRupiah(item.total)}</td>

                <td>
                  <span
                    className={`badge ${
                      item.status === "LUNAS"
                        ? "bg-success"
                        : "bg-warning text-dark"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    Hapus
                  </button>
                </td>

              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>

  </div>
</div>
</div>

  );
}

export default Tagihan;