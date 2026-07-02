import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    if (!window.confirm("Yakin ingin logout?")) return;

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div
      className="bg-dark text-white d-flex flex-column p-1"
      style={{
        width: "250px",
        height: "100vh",
        position: "sticky",
        top: 0,
      }}
    >
      {/* HEADER */}
      <div className="text-center mb-3">
        <i className="bi bi-router-fill text-info" style={{ fontSize: "55px" }}></i>

        <h4 className="mt-2">CiaWifi</h4>

        <small className="text-secondary">
          Internet Billing System
        </small>
      </div>

      {/* USER INFO */}
      <div className="text-center mb-4">
        <i className="bi bi-person-circle fs-1"></i>

        <h6 className="mt-1 mb-0">
          {user?.nama || "Administrator"}
        </h6>

        <small className="text-info">
          {user?.role || "ADMIN"}
        </small>
      </div>

      {/* MENU (INI YANG PENTING) */}
      <div className="flex-grow-1 overflow-auto">

            <NavLink
  to="/histori-pembayaran-global"
  className={({ isActive }) =>
    `d-block p-1 mb-1 rounded text-decoration-none ${
      isActive ? "bg-primary text-white" : "text-white"
    }`
  }
>
  <i className="bi bi-clock-history me-1"></i>
 Histori Bayar
</NavLink>


        <NavLink to="/dashboard" className={({ isActive }) =>
          `d-block p-1 mb-1 rounded text-decoration-none ${
            isActive ? "bg-primary text-white" : "text-white"
          }`
        }>
          <i className="bi bi-speedometer2 me-1"></i>
          Dashboard
        </NavLink>

        <NavLink to="/pelanggan" className={({ isActive }) =>
          `d-block p-1 mb-1 rounded text-decoration-none ${
            isActive ? "bg-primary text-white" : "text-white"
          }`
        }>
          <i className="bi bi-people me-2"></i>
          Pelanggan
        </NavLink>

        <NavLink to="/tagihan" className={({ isActive }) =>
          `d-block p-1 mb-1 rounded text-decoration-none ${
            isActive ? "bg-primary text-white" : "text-white"
          }`
        }>
          <i className="bi bi-receipt me-1"></i>
          Tagihan
        </NavLink>

        <NavLink to="/pembayaran" className={({ isActive }) =>
          `d-block p-1 mb-1 rounded text-decoration-none ${
            isActive ? "bg-primary text-white" : "text-white"
          }`
        }>
          <i className="bi bi-cash-coin me-1"></i>
          Pembayaran
        </NavLink>

        <NavLink to="/user" className={({ isActive }) =>
          `d-block p-1 mb-1 text-decoration-none ${
            isActive ? "bg-primary text-white" : "text-white"
          }`
        }>
          <i className="bi bi-people-fill me-2"></i>
          User
        </NavLink>

      </div>

      {/* LOGOUT (FIX NENPEL DI BAWAH) */}
      <div className="pt-3 border-top">
        <button className="btn btn-danger w-100" onClick={handleLogout}>
          <i className="bi bi-box-arrow-right me-2"></i>
          Logout
        </button>
      </div>

    </div>
  );
}

export default Sidebar;