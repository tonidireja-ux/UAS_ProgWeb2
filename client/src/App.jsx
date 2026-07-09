import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Pelanggan from "./pages/Pelanggan";
import Tagihan from "./pages/Tagihan";
import Pembayaran from "./pages/Pembayaran";
import User from "./pages/User";
import CekTagihan from "./pages/CekTagihan";
import HistoriPembayaran from "./pages/HistoriPembayaran";
import HistoriPembayaranGlobal from "./pages/HistoriPembayaranGlobal";

function MainLayout() {
  return (
    <div className="d-flex vh-100 overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Area Konten */}
      <div
        className="container-fluid p-4"
        style={{
          flex: 1,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/pelanggan"
            element={
              <ProtectedRoute>
                <Pelanggan />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tagihan"
            element={
              <ProtectedRoute>
                <Tagihan />
              </ProtectedRoute>
            }
          />

          <Route
            path="/pembayaran"
            element={
              <ProtectedRoute>
                <Pembayaran />
              </ProtectedRoute>
            }
          />

          <Route
            path="/histori-pembayaran"
            element={
              <ProtectedRoute>
                <HistoriPembayaran />
              </ProtectedRoute>
            }
          />

          

          <Route
            path="/histori-pembayaran-global"
            element={
              <ProtectedRoute>
                <HistoriPembayaranGlobal />
              </ProtectedRoute>
            }
          />

          <Route
            path="/user"
            element={
              <ProtectedRoute>
                <User />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cek-tagihan"
            element={<CekTagihan />}
          />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
       {/* Tanpa Sidebar */}
      <Route path="/login" element={<Login />} />
      <Route path="/cek-tagihan" element={<CekTagihan />} />

      <Route
        path="/histori-pembayaran/:kode?"
        element={<HistoriPembayaran />}
      />

      {/* Dengan Sidebar */}
      <Route path="/*" element={<MainLayout />} />

    </Routes>
  );
}