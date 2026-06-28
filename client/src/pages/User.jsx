import { useEffect, useState } from "react";
import api from "../axios";

function User() {
  const [data, setData] = useState([]);

  const [form, setForm] = useState({
    nama: "",
    username: "",
    password: "",
    role: "ADMIN",
  });

  // =========================
  // LOAD DATA USER
  // =========================
  const loadData = async () => {
    try {
      const res = await api.get("/user");
      setData(res.data.data || []);
    } catch (err) {
      // jangan alert biar tidak spam
      console.log("GET USER ERROR:", err.response?.status);
    }
  };

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // SIMPAN USER
  // =========================
  const simpan = async () => {
    if (!form.nama || !form.username || !form.password) {
      alert("Semua field wajib diisi");
      return;
    }

    try {
      const res = await api.post("/user", form);

      alert(res.data.message || "User berhasil ditambahkan");

      setForm({
        nama: "",
        username: "",
        password: "",
        role: "ADMIN",
      });

      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menyimpan");
    }
  };

  // =========================
  // HAPUS USER
  // =========================
  const hapus = async (id) => {
    if (!window.confirm("Hapus user ini?")) return;

    try {
      const res = await api.delete(`/user/${id}`);
      alert(res.data.message || "User berhasil dihapus");
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Gagal menghapus");
    }
  };

  // =========================
  // EFFECT (ANTI SPAM DEBUG)
  // =========================
  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container">

      <h3 className="mb-4">Manajemen User</h3>

      {/* FORM */}
      <div className="card mb-4">
        <div className="card-header">Tambah User</div>

        <div className="card-body">
          <div className="row">

            <div className="col-md-3">
              <label>Nama</label>
              <input className="form-control" name="nama" value={form.nama} onChange={handleChange} />
            </div>

            <div className="col-md-3">
              <label>Username</label>
              <input className="form-control" name="username" value={form.username} onChange={handleChange} />
            </div>

            <div className="col-md-2">
              <label>Password</label>
              <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} />
            </div>

            <div className="col-md-2">
              <label>Role</label>
              <select className="form-control" name="role" value={form.role} onChange={handleChange}>
                <option value="ADMIN">ADMIN</option>
                <option value="PETUGAS">PETUGAS</option>
              </select>
            </div>

            <div className="col-md-2 d-flex align-items-end">
              <button className="btn btn-primary w-100" onClick={simpan}>
                Simpan
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* TABLE */}
      <div className="card">
        <div className="card-header">Daftar User</div>

        <div className="card-body">

          <table className="table table-bordered table-striped">

            <thead>
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>Username</th>
                <th>Role</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {data.map((u, index) => (
                <tr key={u.id}>
                  <td>{index + 1}</td>
                  <td>{u.nama}</td>
                  <td>{u.username}</td>
                  <td>{u.role}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => hapus(u.id)}>
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}

              {data.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center">
                    Belum ada data
                  </td>
                </tr>
              )}
            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
}

export default User;