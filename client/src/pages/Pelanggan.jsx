import { useEffect, useState } from "react";
import api from "../axios";
import "../styles/pelanggan.css";
import { useNavigate } from "react-router-dom";

function Pelanggan() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
 
  const [data, setData] = useState([]);
  const filteredData = data.filter((item) => {
  const cari = keyword.toLowerCase();

  return (
    item.kodePelanggan?.toLowerCase().includes(cari) ||
    item.nama?.toLowerCase().includes(cari)
  );
});

  // ==========================
  // STATE
  // ==========================
  const [form, setForm] = useState({
    kodePelanggan: "",
    nama: "",
    alamat: "",
    noHp: "",
    email: "",
    paketId: "",
    status: "AKTIF",
  });

  const [formPaket, setFormPaket] = useState({
    nama: "",
    harga: "",
  });

  
  const [paket, setPaket] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ==========================
  // GET DATA PELANGGAN
  // ==========================
  const fetchData = async () => {
    try {
      const res = await api.get("/pelanggan");
      setData(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // GET DATA PAKET
  // ==========================
  const fetchPaket = async () => {
    try {
      const res = await api.get("/paket");
      setPaket(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ==========================
  // HANDLE INPUT
  // ==========================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // HANDLE INPUT PAKET
  // ==========================
  const handlePaketChange = (e) => {
    setFormPaket({
      ...formPaket,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // TAMBAH PAKET
  // ==========================
  const simpanPaket = async () => {
    try {
      await api.post("/paket", {
        nama: formPaket.nama,
        harga: Number(formPaket.harga),
      });

      alert("Paket berhasil ditambahkan");

      fetchPaket();

      setFormPaket({
        nama: "",
        harga: "",
      });

      setShowModal(false);

    } catch (err) {
      console.log(err);
      alert("Gagal menambah paket");
    }
  };

  // ==========================
  // HAPUS PAKET
  // ==========================
  const hapusPaket = async () => {
    if (!form.paketId) {
      alert("Pilih paket terlebih dahulu.");
      return;
    }

    if (!window.confirm("Yakin ingin menghapus paket ini?")) return;

    try {
      await api.delete(`/paket/${form.paketId}`);

      alert("Paket berhasil dihapus.");

      fetchPaket();

      setForm({
        ...form,
        paketId: "",
      });

    } catch (err) {
      console.log(err);
      alert("Gagal menghapus paket.");
    }
  };

  // ==========================
  // SIMPAN / UPDATE
  // ==========================
  const simpan = async () => {
    try {

      const payload = {
        kodePelanggan: form.kodePelanggan,
        nama: form.nama,
        alamat: form.alamat,
        noHp: form.noHp,
        email: form.email,
        paketId: Number(form.paketId),
        status: form.status,
      };

      if (editId) {
        await api.put(`/pelanggan/${editId}`, payload);
        alert("Data berhasil diubah");
      } else {
        await api.post("/pelanggan", payload);
        alert("Data berhasil disimpan");
      }

      setForm({
        kodePelanggan: "",
        nama: "",
        alamat: "",
        noHp: "",
        email: "",
        paketId: "",
        status: "AKTIF",
      });

      setEditId(null);

      fetchData();

    } catch (err) {

      console.log(err);
      console.log(err.response?.data);

      alert(
        err.response?.data?.message ||
        "Gagal menyimpan data"
      );
    }
  };

  // ==========================
  // EDIT
  // ==========================
  const editData = (item) => {

    setEditId(item.id);

    setForm({
      kodePelanggan: item.kodePelanggan,
      nama: item.nama,
      alamat: item.alamat,
      noHp: item.noHp,
      email: item.email || "",
      paketId: item.paketId,
      status: item.status,
    });

  };

  // ==========================
  // HAPUS PELANGGAN
  // ==========================
  const hapus = async (id) => {

    if (!window.confirm("Yakin ingin menghapus data?")) return;

    try {

      await api.delete(`/pelanggan/${id}`);

      alert("Data berhasil dihapus");

      fetchData();

    } catch (err) {

      console.log(err);
      alert("Gagal menghapus data");

    }
  };

  // ==========================
  // LOAD DATA
  // ==========================
  useEffect(() => {
    fetchData();
    fetchPaket();
  }, []);

  // ==========================
  // RETURN
  // ==========================
  return (
    <div>

      {/* Judul */}
      <div className="bg-primary text-white p-2 rounded mb-3">
        <h2 className="mb-0">
          Data Pelanggan
        </h2>
      </div>

      {/* ====================== */}
      {/* FORM */}
      {/* ====================== */}
      <div className="card shadow-sm mb-1">
        <div className="card-body">

          <div className="row g-3">

  {/* Kode Pelanggan */}
  <div className="col-md">
    <label className="form-label">Kode Pelanggan</label>
    <input
      type="text"
      name="kodePelanggan"
      value={form.kodePelanggan}
      onChange={handleChange}
      className="form-control"
      placeholder="PLG001"
      maxLength={10}
    />
  </div>

           {/* Nama */}
  <div className="col-md">
    <label className="form-label">Nama</label>
    <input
      type="text"
      name="nama"
      value={form.nama}
      onChange={handleChange}
      className="form-control"
      placeholder="Nama"
      maxLength={30}
    />
  </div>

  {/* Alamat */}
  <div className="col-md">
    <label className="form-label">Alamat</label>
    <input
      type="text"
      name="alamat"
      value={form.alamat}
      onChange={handleChange}
      className="form-control"
      placeholder="Alamat"
      maxLength={40}
    />
  </div>

  {/* No HP */}
  <div className="col-md">
    <label className="form-label">No HP</label>
    <input
      type="text"
      name="noHp"
      value={form.noHp}
      onChange={handleChange}
      className="form-control"
      placeholder="08xxxxxxxx"
      maxLength={15}
    />
  </div>

  {/* Email */}
  <div className="col-md">
    <label className="form-label">Email</label>
    <input
      type="email"
      name="email"
      value={form.email}
      onChange={handleChange}
      className="form-control"
      placeholder="email@gmail.com"
      maxLength={40}
    />
  </div>

</div>

          {/* ====================== */}
          {/* STATUS + PAKET */}
          {/* ====================== */}

          <div className="row mt-3 align-items-end">

            {/* Status */}
            <div className="col-md-2">
              <label className="form-label">
                Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="form-select"
              >
                <option value="AKTIF">
                  AKTIF
                </option>

                <option value="TIDAK AKTIF">
                  TIDAK AKTIF
                </option>
              </select>
            </div>

            {/* Paket + Tombol */}
            <div className="col-md-10">

              <label className="form-label">
                Pilih Paket
              </label>

              <div className="d-flex flex-wrap align-items-center gap-2">

                <select
                  className="form-select"
                  style={{ flex: 1 }}
                  name="paketId"
                  value={form.paketId}
                  onChange={handleChange}
                >
                  <option value="">
                    -- Pilih Paket --
                  </option>

                  {paket.map((item) => (
                    <option
                      key={item.id}
                      value={item.id}
                    >
                      {item.nama} - Rp.{" "}
                      {Number(item.harga).toLocaleString("id-ID")}
                    </option>
                  ))}
                </select>

                {/* Tambah Paket */}
                <button
                  type="button"
                  className="btn btn-primary"
                  title="Tambah Paket"
                  onClick={() => setShowModal(true)}
                >
                  <i className="bi bi-plus-lg"></i>
                </button>

                {/* Hapus Paket */}
                <button
                  type="button"
                  className="btn btn-danger"
                  title="Hapus Paket"
                  onClick={hapusPaket}
                >
                  <i className="bi bi-trash"></i>
                </button>

                {/* Simpan */}
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={simpan}
                >
                  {editId ? "Update" : "Simpan"}
                </button>

                {/* Batal */}
                {editId && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {

                      setEditId(null);

                      setForm({
                        kodePelanggan: "",
                        nama: "",
                        alamat: "",
                        noHp: "",
                        email: "",
                        paketId: "",
                        status: "AKTIF",
                      });

                    }}
                  >
                    Batal
                  </button>
                )}

              </div>

            </div>

          </div>

        </div>
      </div>

        <div className="row mb-1">
          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Cari Kode / Nama Pelanggan..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
        </div>

      {/* ====================== */}
      {/* TABEL PELANGGAN */}
      {/* ====================== */}

      <div className="card shadow-sm">
  <div className="card-body">

    <div className="table-scroll">
      <table className="table table-bordered table-hover align-middle">

              <thead className="table-primary">
                <tr>
                  <th width="60">No</th>
                  <th>Nama</th>
                  <th>Kode Pelanggan</th>
                  <th>Alamat</th>
                  <th>No HP</th>
                  <th>Email</th>
                  <th>Paket</th>
                  <th>Status</th>
                  <th width="120">Aksi</th>
                </tr>
              </thead>

              <tbody>

                {data.length === 0 ? (

                  <tr>
                    <td colSpan="9" className="text-center">
                      Belum ada data
                    </td>
                  </tr>

                ) : (

                  filteredData.map((item, index) => (

                    <tr key={item.id}>

                      <td>{index + 1}</td>
                      <td>{item.nama}</td>
                      <td>{item.kodePelanggan}</td>
                      <td>{item.alamat}</td>
                      <td>{item.noHp}</td>
                      <td>{item.email}</td>
                      <td>{item.paket?.nama ?? "-"}</td>

                      <td>
                        {item.status === "AKTIF" ? (
                          <span className="badge bg-success">
                            AKTIF
                          </span>
                        ) : (
                          <span className="badge bg-danger">
                            TIDAK AKTIF
                          </span>
                        )}
                      </td>

                      <td className="text-center">

                        <button
                          type="button"
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => editData(item)}
                        >
                          <i className="bi bi-pencil-square"></i>
                        </button>

                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => hapus(item.id)}
                        >
                          <i className="bi bi-trash-fill"></i>
                        </button>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>
      </div>

      {/* ====================== */}
      {/* MODAL TAMBAH PAKET */}
      {/* ====================== */}

        {showModal && (
        <>
          <div
            className="modal fade show"
            style={{ display: "block" }}
            tabIndex="-1"
          >
            <div className="modal-dialog">
              <div className="modal-content">

                {/* Header */}
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title">
                    Tambah Paket
                  </h5>

                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>

                {/* Body */}
                <div className="modal-body">

                  <div className="mb-1">
                    <label className="form-label">
                      Nama Paket
                    </label>

                    <input
                      type="text"
                      name="nama"
                      className="form-control"
                      value={formPaket.nama}
                      onChange={handlePaketChange}
                      placeholder="Masukkan nama paket"
                    />
                  </div>

                  <div className="mb-1">
                    <label className="form-label">
                      Harga
                    </label>

                    <input
                      type="number"
                      name="harga"
                      className="form-control"
                      value={formPaket.harga}
                      onChange={handlePaketChange}
                      placeholder="Masukkan harga"
                    />
                  </div>

                </div>

                {/* Footer */}
                <div className="modal-footer">

                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Batal
                  </button>

                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={simpanPaket}
                  >
                    Simpan
                  </button>

                </div>

              </div>
            </div>
          </div>

          {/* Background */}
          <div
            className="modal-backdrop fade show"
            onClick={() => setShowModal(false)}
          ></div>
        </>
      )}

    </div>
  );
}

export default Pelanggan;