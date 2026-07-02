import { useEffect, useState } from "react";
import api from "../axios";

function HistoriPembayaranGlobal() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================
  // LOAD SEMUA HISTORI PEMBAYARAN
  // ==========================
  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await api.get("/pembayaran/histori");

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
  }, []);

  const formatRupiah = (angka) => {
    return `Rp ${Number(angka || 0).toLocaleString("id-ID")}`;
  };

  return (
    <div className="container-fluid">

      {/* HEADER */}
      <div className="bg-primary text-white rounded p-3 mb-4">
        <h2 className="mb-0">
          Histori Pembayaran Seluruh Pelanggan
        </h2>
      </div>

      {/* CARD */}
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

                      <td className="fw-bold text-success">
                        {formatRupiah(item.jumlah)}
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

export default HistoriPembayaranGlobal;