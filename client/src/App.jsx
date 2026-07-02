import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Pelanggan from "./pages/Pelanggan";
import Tagihan from "./pages/Tagihan";
import Pembayaran from "./pages/Pembayaran";
import User from "./pages/User";   // <-- Tambahkan ini
import CekTagihan from "./pages/CekTagihan";
import HistoriPembayaran from "./pages/HistoriPembayaran";
import HistoriPembayaranGlobal from "./pages/HistoriPembayaranGlobal";

function MainLayout() {
  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container-fluid p-4">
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
              path="/histori-pembayaran/:kode?"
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
                  <HistoriPembayaranGlobal     />
                </ProtectedRoute>
              }
              />

          <Route
           path="/user"
            element={<ProtectedRoute>
              <User />
                  </ProtectedRoute>
            }
          />
          <Route path="/cek-tagihan" element={<CekTagihan />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/*" element={<MainLayout />} />
    </Routes>
  );
}