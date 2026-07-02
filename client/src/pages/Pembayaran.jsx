import { useEffect, useState } from "react";
import api from "../axios";

function Pembayaran() {
  const [histori, setHistori] = useState([]);
  const [tagihan, setTagihan] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    tagihanId: "",
    jumlah: "",
    metode: "cash",
  });

  // =========================
  // GET TAGIHAN
  // =========================
  const fetchTagihan = async () => {
    try {
      const res = await api.get("/tagihan");
      setTagihan(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

        useEffect(() => {
        fetchTagihan();
        fetchHistori();
        }, []);

// =========================
// GET HISTORI PEMBAYARAN
// =========================
const fetchHistori = async () => {
  try {
    const res = await api.get("/pembayaran");

    setHistori(res.data.data || []);

  } catch (err) {
    console.log(err);
  }
};

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // BAYAR TAGIHAN
  // =========================
  const handleBayar = async () => {
    if (!form.tagihanId || !form.jumlah) {
      alert("Pilih tagihan & isi jumlah pembayaran");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/pembayaran", {
        tagihanId: Number(form.tagihanId),
        jumlah: Number(form.jumlah),
        metode: form.metode,
      });

      alert(res.data.message || "Pembayaran berhasil");

      setForm({
        tagihanId: "",
        jumlah: "",
        metode: "cash",
      });

      fetchTagihan();
      fetchHistori();

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Gagal pembayaran");
    } finally {
      setLoading(false);
    }
  };

  const tagihanBelumLunas = tagihan.filter(
    (t) => t.status !== "LUNAS"
  );

  return (
    <div className="container mt-4">

      {/* HEADER */}
      <div className="bg-primary text-white p-3 rounded shadow-sm mb-4 d-flex align-items-center gap-2">
        <i className="bi bi-cash-coin fs-3"></i>
        <h4 className="mb-0">Pembayaran Tagihan</h4>
      </div>

      <div className="row">

        {/* =========================
            FORM PEMBAYARAN
        ========================= */}
        <div className="col-md-5">

          <div className="card shadow-sm border-0">
            <div className="card-body">

              <h5 className="mb-3">
                <i className="bi bi-receipt me-2"></i>
                Form Pembayaran
              </h5>

              {/* TAGIHAN */}
              <label className="form-label">Pilih Tagihan</label>
              <select
                name="tagihanId"
                value={form.tagihanId}
                onChange={handleChange}
                className="form-select mb-3"
              >
                <option value="">-- Pilih Tagihan --</option>

                {tagihanBelumLunas.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.pelanggan?.nama} • {t.bulan} {t.tahun} • Rp {t.total}
                  </option>
                ))}
              </select>

              {/* JUMLAH */}
              <label className="form-label">Jumlah Bayar</label>
              <div className="input-group mb-3">
                <span className="input-group-text">
                  <i className="bi bi-currency-dollar"></i>
                </span>
                <input
                  type="number"
                  name="jumlah"
                  value={form.jumlah}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Masukkan jumlah"
                />
              </div>

              {/* METODE */}
              <label className="form-label">Metode</label>
              <select
                name="metode"
                value={form.metode}
                onChange={handleChange}
                className="form-select mb-4"
              >
                <option value="cash">💵 Cash</option>
                <option value="transfer">🏦 Transfer</option>
              </select>

              {/* BUTTON */}
              <button
                className="btn btn-success w-100 d-flex align-items-center justify-content-center gap-2"
                onClick={handleBayar}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm"></span>
                    Memproses...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle"></i>
                    Bayar Sekarang
                  </>
                )}
              </button>

            </div>
          </div>
        </div>

        {/* =========================
            LIST TAGIHAN
        ========================= */}
        <div className="col-md-7">

          <div className="card shadow-sm border-0">
            <div className="card-body">

              <h5 className="mb-3">
                <i className="bi bi-list-check me-2"></i>
                Tagihan Belum Lunas
              </h5>

              {/* SCROLL AREA */}
              <div style={{ maxHeight: "420px", overflowY: "auto" }}>

                <table className="table table-hover align-middle">

                  <thead className="table-light">
                    <tr>
                      <th>Pelanggan</th>
                      <th>Bulan</th>
                      <th>Total</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {tagihanBelumLunas.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center text-muted">
                          Semua tagihan sudah lunas 🎉
                        </td>
                      </tr>
                    ) : (
                      tagihanBelumLunas.map((t) => (
                        <tr
                          key={t.id}
                          className="table-warning"
                        >
                          <td>{t.pelanggan?.nama}</td>
                          <td>{t.bulan} {t.tahun}</td>
                          <td>Rp {t.total}</td>
                          <td>
                            <span className="badge bg-warning text-dark">
                              {t.status}
                            </span>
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

      </div>
    </div>
  );
}

export default Pembayaran;