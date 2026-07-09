import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../axios";

function CekTagihan() {
  const navigate = useNavigate();

  const [kodePelanggan, setKodePelanggan] = useState("");
  const [hasil, setHasil] = useState(null);
  const [loading, setLoading] = useState(false);

  // ==========================
  // CEK TAGIHAN
  // ==========================
  const cek = async () => {
    if (!kodePelanggan.trim()) {
      alert("Masukkan Kode Pelanggan!");
      return;
    }

    try {
      setLoading(true);

      const res = await api.get(`/konsumen/${kodePelanggan}`);

      setHasil(res.data);
    } catch (error) {
      console.log(error);
      alert("Data pelanggan tidak ditemukan");
      setHasil(null);
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // RESET
  // ==========================
  const reset = () => {
    setKodePelanggan("");
    setHasil(null);
  };

  return (
    <div className="container mt-4">

      <div className="card shadow">

        {/* Header */}
        <div className="bg-primary text-white rounded-top p-3 d-flex justify-content-between align-items-center">
          <h2 className="mb-0">
            Cek Tagihan
          </h2>

          <button
            className="btn btn-light btn-sm"
            onClick={() => navigate("/login")}
          >
            <i className="bi bi-arrow-left me-1"></i>
            Kembali
          </button>
        </div>

        {/* Body */}
        <div className="card-body">

          <div className="row g-2 align-items-end">

            <div className="col-md-8">
              <label className="form-label">
                Kode Pelanggan
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Masukkan Kode Pelanggan"
                value={kodePelanggan}
                onChange={(e) => setKodePelanggan(e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <button
                className="btn btn-primary w-100"
                onClick={cek}
                disabled={loading}
              >
                {loading ? "Memproses..." : "Cek Tagihan"}
              </button>
            </div>

            <div className="col-md-2">
              <button
                className="btn btn-secondary w-100"
                onClick={reset}
              >
                Reset
              </button>
            </div>

          </div>

          {/* HASIL */}
          {hasil && (
            <div className="card border-success mt-4">

              <div className="card-header bg-success text-white">
                Informasi Pelanggan
              </div>

              <div className="card-body">

                <table className="table table-bordered">

                  <tbody>

                    <tr>
                      <th width="220">Kode Pelanggan</th>
                      <td>{hasil.pelanggan?.kodePelanggan}</td>
                    </tr>

                    <tr>
                      <th>Nama</th>
                      <td>{hasil.pelanggan?.nama}</td>
                    </tr>

                    <tr>
                      <th>Status</th>
                      <td>
                        {hasil.status === "LUNAS SEMUA" ? (
                          <span className="badge bg-success">
                            LUNAS SEMUA
                          </span>
                        ) : (
                          <span className="badge bg-danger">
                            BELUM LUNAS
                          </span>
                        )}
                      </td>
                    </tr>

                    <tr>
                      <th>Total Tagihan</th>
                      <td>
                        <b className="text-danger">
                          Rp{" "}
                          {Number(
                            hasil.totalTagihan || 0
                          ).toLocaleString("id-ID")}
                        </b>
                      </td>
                    </tr>

                  </tbody>

                </table>

                {/* Daftar Tagihan */}
                {hasil.tagihan && hasil.tagihan.length > 0 && (
                  <>
                    <h5 className="mt-4">
                      Daftar Tagihan
                    </h5>

                    <table className="table table-striped table-bordered">

                      <thead className="table-dark">
                        <tr>
                          <th width="60">No</th>
                          <th>Bulan</th>
                          <th>Tahun</th>
                          <th>Total</th>
                        </tr>
                      </thead>

                      <tbody>

                        {hasil.tagihan.map((item, index) => (
                          <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>{item.bulan}</td>
                            <td>{item.tahun}</td>
                            <td>
                              Rp{" "}
                              {Number(item.total || 0).toLocaleString("id-ID")}
                            </td>
                          </tr>
                        ))}

                      </tbody>

                    </table>
                  </>
                )}

                {/* Tombol */}
                <div className="mt-4 d-flex gap-2">

                  <button
                    className="btn btn-success"
                    onClick={() =>
                      navigate(
                        `/histori-pembayaran/${hasil.pelanggan.kodePelanggan}`
                      )
                    }
                  >
                    Lihat Histori Pembayaran
                  </button>

                  <button
                    className="btn btn-primary"
                    onClick={reset}
                  >
                    Cek Lagi
                  </button>

                </div>

              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default CekTagihan;