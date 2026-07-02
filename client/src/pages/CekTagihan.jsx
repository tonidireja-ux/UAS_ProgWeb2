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

  // reset form
  const reset = () => {
    setKodePelanggan("");
    setHasil(null);
  };

  return (
    <div className="container mt-4">

      <div className="card shadow">

        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Cek Tagihan Pelanggan</h4>
        </div>

        <div className="card-body">

          {/* INPUT */}
          <div className="row mb-3">

            <div className="col-md-8">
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
                {loading ? "Loading..." : "CEK"}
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
            <div className="card border-success mt-3">

              <div className="card-header bg-success text-white">
                Informasi Pelanggan
              </div>

              <div className="card-body">

                <table className="table table-bordered">

                  <tbody>

                    <tr>
                      <th>Kode Pelanggan</th>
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
                          Rp {Number(hasil.totalTagihan || 0).toLocaleString("id-ID")}
                        </b>
                      </td>
                    </tr>

                  </tbody>

                </table>

                {/* TAGIHAN LIST */}
                {hasil.tagihan && hasil.tagihan.length > 0 && (
                  <>
                    <h5 className="mt-3">Daftar Tagihan</h5>

                    <table className="table table-striped table-bordered">

                      <thead className="table-dark">
                        <tr>
                          <th>No</th>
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
                              Rp {Number(item.total || 0).toLocaleString("id-ID")}
                            </td>
                          </tr>
                        ))}
                      </tbody>

                    </table>
                  </>
                )}

                {/* BUTTON */}
                <div className="mt-4 d-flex gap-2">

                    <button
                    className="btn btn-success"
                    onClick={() =>
                        navigate(`/histori-pembayaran/${hasil.pelanggan.kodePelanggan}`)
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