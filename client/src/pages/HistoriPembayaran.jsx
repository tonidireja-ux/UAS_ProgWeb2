import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../axios";

function HistoriPembayaran() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const { kode } = useParams();
  const navigate = useNavigate();

  // ==========================
  // LOAD HISTORI PEMBAYARAN
  // ==========================
  const fetchData = async () => {
    try {
      const res = await api.get(`/konsumen/histori-pembayaran/${kode}`);
      setData(res.data.data || []);
    } catch (err) {
      console.log(err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [kode]);

  return (
    <div className="container-fluid">

      {/* Header */}
      <div className="bg-primary text-white rounded p-3 mb-3 d-flex justify-content-between align-items-center">
        <h2 className="mb-0">
          Histori Pembayaran
        </h2>

        <button
          className="btn btn-light btn-sm"
          onClick={() => navigate("/cek-tagihan")}
        >
          <i className="bi bi-arrow-left me-1"></i>
          Kembali
        </button>
      </div>

      {/* Card */}
      <div className="card shadow-sm">

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-bordered table-hover align-middle">

              <thead className="table-primary text-center">

                <tr>
                  <th width="60">No</th>
                  <th>Tanggal Bayar</th>
                  <th>Kode Pelanggan</th>
                  <th>Nama Pelanggan</th>
                  <th>Paket</th>
                  <th>Bulan</th>
                  <th>Tahun</th>
                  <th>Total Bayar</th>
                  <th>Metode</th>
                  <th>Status</th>
                </tr>

              </thead>

              <tbody>

                {loading ? (

                  <tr>
                    <td colSpan="10" className="text-center">
                      Memuat data...
                    </td>
                  </tr>

                ) : data.length === 0 ? (

                  <tr>
                    <td colSpan="10" className="text-center">
                      Belum ada histori pembayaran.
                    </td>
                  </tr>

                ) : (

                  data.map((item, index) => (

                    <tr key={item.id}>

                      <td className="text-center">
                        {index + 1}
                      </td>

                      <td>
                        {new Date(item.tanggal).toLocaleDateString("id-ID")}
                      </td>

                      <td>
                        {item.tagihan?.pelanggan?.kodePelanggan}
                      </td>

                      <td>
                        {item.tagihan?.pelanggan?.nama}
                      </td>

                      <td>
                        {item.tagihan?.pelanggan?.paket?.nama || "-"}
                      </td>

                      <td>
                        {item.tagihan?.bulan}
                      </td>

                      <td>
                        {item.tagihan?.tahun}
                      </td>

                      <td>
                        Rp{" "}
                        {Number(item.jumlah).toLocaleString("id-ID")}
                      </td>

                      <td className="text-capitalize">
                        {item.metode}
                      </td>

                      <td className="text-center">
                        <span className="badge bg-success">
                          LUNAS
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
  );
}

export default HistoriPembayaran;