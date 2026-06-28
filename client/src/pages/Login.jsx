import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../axios";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    if (!form.username || !form.password) {
      alert("Username dan Password wajib diisi");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login berhasil");

      navigate("/dashboard");

    } catch (err) {
      console.log(err);

      alert(
        err.response?.data?.message ||
        "Login gagal"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container-fluid vh-100 bg-light d-flex justify-content-center align-items-center"
    >
      <div
        className="card shadow-lg border-0"
        style={{
          width: "420px",
          borderRadius: "18px",
        }}
      >
        <div className="card-body p-4">

          <div className="text-center mb-4">
            <i
              className="bi bi-router-fill text-primary"
              style={{ fontSize: "60px" }}
            ></i>

            <h3 className="mt-3 fw-bold">
              DataBayar ISP
            </h3>

            <p className="text-muted">
              Login Administrator
            </p>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Username
            </label>

            <input
              type="text"
              className="form-control"
              name="username"
              value={form.username}
              onChange={handleChange}
            />
          </div>

          <div className="mb-4">
            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              className="form-control"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <button
            className="btn btn-primary w-100"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Memproses...
              </>
            ) : (
              <>
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Login
              </>
            )}
          </button>

        </div>
      </div>
    </div>
  );
}

export default Login;