const prisma = require("../config/prisma");

// =============================
// CREATE PELANGGAN
// =============================
exports.create = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { nama, alamat, noHp, email, paketId } = req.body;

    // 🔥 VALIDASI SEDERHANA
    if (!nama || !alamat || !noHp) {
      return res.status(400).json({
        success: false,
        message: "nama, alamat, noHp wajib diisi",
      });
    }

  const pelanggan = await prisma.pelanggan.create({
  data: {
    nama: String(nama),
    alamat: String(alamat),
    noHp: String(noHp),
    email: email ? String(email) : null,
    paketId: Number(paketId),
  },
});

    return res.status(201).json({
      success: true,
      data: pelanggan,
    });

  } catch (error) {
  console.error(error);

  return res.status(500).json({
    success: false,
    message: error.message,
    code: error.code,
    meta: error.meta,
  });
}
};

// =============================
// GET ALL PELANGGAN
// =============================
exports.getAll = async (req, res) => {
  try {
    const pelanggan = await prisma.pelanggan.findMany({
      include: {
        paket: true,
      },
      orderBy: {
        id: "desc", // 🔥 biar data terbaru di atas
      },
    });

    return res.status(200).json({
      success: true,
      total: pelanggan.length,
      data: pelanggan,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// GET BY ID
// =============================
exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const pelanggan = await prisma.pelanggan.findUnique({
      where: { id },
      include: { paket: true },
    });

    if (!pelanggan) {
      return res.status(404).json({
        success: false,
        message: "Pelanggan tidak ditemukan",
      });
    }

    return res.status(200).json({
      success: true,
      data: pelanggan,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// UPDATE
// =============================
exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nama, alamat, noHp, email, paketId } = req.body;

    const cek = await prisma.pelanggan.findUnique({
      where: { id },
    });

    if (!cek) {
      return res.status(404).json({
        success: false,
        message: "Pelanggan tidak ditemukan",
      });
    }

    const pelanggan = await prisma.pelanggan.update({
      where: { id },
      data: {
        nama,
        alamat,
        noHp,
        email,
        paketId: paketId ? Number(paketId) : undefined, // 🔥 FIX
      },
    });

    return res.status(200).json({
      success: true,
      message: "Pelanggan berhasil diupdate",
      data: pelanggan,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// DELETE
// =============================
exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const cek = await prisma.pelanggan.findUnique({
      where: { id },
    });

    if (!cek) {
      return res.status(404).json({
        success: false,
        message: "Pelanggan tidak ditemukan",
      });
    }

    await prisma.pelanggan.delete({
      where: { id },
    });

    return res.status(200).json({
      success: true,
      message: "Pelanggan berhasil dihapus",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};