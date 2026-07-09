import { useEffect, useState } from "react";
import api from "../axios";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bulan, setBulan] = useState(new Date().getMonth() + 1);
  const [tahun, setTahun] = useState(new Date().getFullYear());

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

  const fetchData = async () => {
    try {
      const res = await api.get(
        `/dashboard?bulan=${bulan}&tahun=${tahun}`
        );
      setData(res.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  fetchData();
}, [bulan, tahun]);

  if (loading || !data) {
    return <div className="p-4">Loading dashboard...</div>;
  }

  // ======================
  // CHART DATA
  // ======================
  const barData = {
    labels: ["Pelanggan", "Tagihan", "Lunas", "Belum Bayar"],
    datasets: [
      {
        label: "Statistik",
        data: [
          data.totalPelanggan,
          data.totalTagihan,
          data.tagihanLunas,
          data.tagihanBelum,
        ],
        backgroundColor: ["#0d6efd", "#20c997", "#198754", "#dc3545"],
      },
    ],
  };

  const pieData = {
    labels: ["Lunas", "Belum Bayar"],
    datasets: [
      {
        data: [data.tagihanLunas, data.tagihanBelum],
        backgroundColor: ["#198754", "#ffc107"],
      },
    ],
  };

  return (
    <div className="container mt-3">

      <div className="d-flex justify-content-between align-items-center mb-4">

  <h3 className="mb-0">📊 Dashboard Statistik</h3>

  <div className="d-flex gap-2">

    <select
      className="form-select"
      value={bulan}
      onChange={(e) => setBulan(Number(e.target.value))}
    >
      {daftarBulan.map((item, index) => (
        <option key={index} value={index + 1}>
          {item}
        </option>
      ))}
    </select>

    <select
      className="form-select"
      value={tahun}
      onChange={(e) => setTahun(Number(e.target.value))}
    >
      {[2025, 2026, 2027].map((th) => (
        <option key={th} value={th}>
          {th}
        </option>
      ))}
    </select>

  </div>

</div>

      {/* ======================
          STAT CARDS
      ====================== */}
      <div className="row g-3 mb-3">

        <div className="col-md-3">
          <div className="card shadow-sm text-center p-3">
            <h6>Total Pelanggan</h6>
            <h3>{data.totalPelanggan}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center p-3">
            <h6>Total Tagihan</h6>
            <h3>{data.totalTagihan}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center p-3 text-success">
            <h6>Lunas</h6>
            <h3>{data.tagihanLunas}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm text-center p-3 text-danger">
            <h6>Belum Bayar</h6>
            <h3>{data.tagihanBelum}</h3>
          </div>
        </div>

      </div>

      {/* ======================
          PENDAPATAN (SEJAJAR)
      ====================== */}
      <div className="card shadow-sm p-3 mb-3">

        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Total Pendapatan</h5>

          <h4 className="text-success mb-0">
            Rp {Number(data.totalPendapatan).toLocaleString("id-ID")}
          </h4>
        </div>

      </div>

      {/* ======================
          CHART SECTION
      ====================== */}
      <div className="row g-3">

        {/* BAR CHART (diperkecil) */}
        <div className="col-lg-7">
          <div className="card shadow-sm p-3">

            <h6 className="mb-2">📈 Statistik Sistem</h6>

            <div style={{ height: "250px" }}>
              <Bar
                data={barData}
                options={{
                  maintainAspectRatio: false,
                }}
              />
            </div>

          </div>
        </div>

        {/* PIE CHART (diperkecil) */}
        <div className="col-lg-5">
          <div className="card shadow-sm p-3">

            <h6 className="mb-2">📊 Status Tagihan</h6>

            <div style={{ height: "250px" }}>
              <Pie
                data={pieData}
                options={{
                  maintainAspectRatio: false,
                }}
              />
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;