import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../axios";

function Histori() {
  const { kodePelanggan } = useParams();

  const [pelanggan, setPelanggan] = useState(null);
  const [histori, setHistori] = useState([]);
  const [loading, setLoading] = useState(true);

  const getHistori = async () => {
    try {
      const res = await api.get(
        `/konsumen/histori/${kodePelanggan}`
      );

      setPelanggan(res.data.pelanggan);
      setHistori(res.data.data);
    } catch (err) {
      console.log(err);
      alert("Histori pembayaran tidak ditemukan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getHistori();
  }, []);

  if (loading) {
    return (
      <div className="container mt-4">
        Memuat histori pembayaran...
      </div>
    );
  }

  return (
    <div className="container mt-4">

      <div className="card shadow">

        <div className="card-header bg-success text-white">
          <h4 className="mb-0">
            Histori Pembayaran
          </h4>
        </div>

        <div className="card-body">

          {pelanggan && (
            <div className="mb-3">

              <h5>{pelanggan.nama}</h5>

              <p className="mb-0">
                ID Pelanggan :
                <strong> {pelanggan.kodePelanggan}</strong>
              </p>

            </div>
          )}

          <table className="table table-bordered">

            <thead className="table-primary">
              <tr>
                <th>No</th>
                <th>Bulan</th>
                <th>Tanggal Bayar</th>
                <th>Jumlah</th>
                <th>Metode</th>
              </tr>
            </thead>

            <tbody>

              {histori.length === 0 ? (

                <tr>
                  <td
                    colSpan="5"
                    className="text-center"
                  >
                    Belum ada histori pembayaran.
                  </td>
                </tr>

              ) : (

                histori.map((item, index) => (

                  <tr key={item.id}>

                    <td>{index + 1}</td>

                    <td>
                      {item.tagihan.bulan} {item.tagihan.tahun}
                    </td>

                    <td>
                      {new Date(item.tanggal).toLocaleDateString("id-ID")}
                    </td>

                    <td>
                      Rp {item.jumlah.toLocaleString("id-ID")}
                    </td>

                    <td>{item.metode}</td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Histori;