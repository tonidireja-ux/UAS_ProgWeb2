const prisma = require("../config/prisma");

// =============================
// CREATE PELANGGAN
// =============================
exports.create = async (req, res) => {
  try {
    const {
      kodePelanggan,
      nama,
      alamat,
      noHp,
      email,
      paketId,
    } = req.body;

    // =============================
    // VALIDASI INPUT
    // =============================
    if (
      !kodePelanggan ||
      !nama ||
      !alamat ||
      !noHp ||
      !paketId
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Kode Pelanggan, Nama, Alamat, No HP dan Paket wajib diisi.",
      });
    }

    // =============================
    // CEK KODE PELANGGAN
    // =============================
    const cekKode = await prisma.pelanggan.findUnique({
      where: {
        kodePelanggan: kodePelanggan.trim(),
      },
    });

    if (cekKode) {
      return res.status(400).json({
        success: false,
        message: "Kode Pelanggan sudah digunakan.",
      });
    }

    // =============================
    // CEK EMAIL
    // =============================
    if (email && email.trim() !== "") {
      const cekEmail = await prisma.pelanggan.findFirst({
        where: {
          email: email.trim(),
        },
      });

      if (cekEmail) {
        return res.status(400).json({
          success: false,
          message: "Email sudah digunakan.",
        });
      }
    }

    // =============================
    // CEK PAKET
    // =============================
    const paket = await prisma.paket.findUnique({
      where: {
        id: Number(paketId),
      },
    });

    if (!paket) {
      return res.status(404).json({
        success: false,
        message: "Paket tidak ditemukan.",
      });
    }

    // =============================
    // SIMPAN PELANGGAN
    // =============================
    const pelanggan = await prisma.pelanggan.create({
      data: {
        kodePelanggan: kodePelanggan.trim(),
        nama: nama.trim(),
        alamat: alamat.trim(),
        noHp: noHp.trim(),
        email:
          email && email.trim() !== ""
            ? email.trim()
            : null,
        paketId: Number(paketId),
        status: "AKTIF",
      },
      include: {
        paket: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Pelanggan berhasil ditambahkan.",
      data: pelanggan,
    });

  } catch (error) {

    console.error("CREATE PELANGGAN");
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
        id: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      total: pelanggan.length,
      data: pelanggan,
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// =============================
// GET PELANGGAN BY ID
// =============================
exports.getById = async (req, res) => {
  try {

    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "ID pelanggan tidak valid.",
      });
    }

    const pelanggan = await prisma.pelanggan.findUnique({
      where: {
        id,
      },
      include: {
        paket: true,
      },
    });

    if (!pelanggan) {
      return res.status(404).json({
        success: false,
        message: "Pelanggan tidak ditemukan.",
      });
    }

    return res.status(200).json({
      success: true,
      data: pelanggan,
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// =============================
// GET PELANGGAN BERDASARKAN KODE
// =============================
exports.getByKode = async (req, res) => {
  try {

    const { kodePelanggan } = req.params;

    const pelanggan = await prisma.pelanggan.findUnique({
      where: {
        kodePelanggan: kodePelanggan.trim(),
      },
      include: {
        paket: true,
      },
    });

    if (!pelanggan) {
      return res.status(404).json({
        success: false,
        message: "Kode pelanggan tidak ditemukan.",
      });
    }

    return res.status(200).json({
      success: true,
      data: pelanggan,
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
// =============================
// UPDATE PELANGGAN
// =============================
exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const {
      kodePelanggan,
      nama,
      alamat,
      noHp,
      email,
      paketId,
      status,
    } = req.body;

    // =============================
    // CEK PELANGGAN
    // =============================
    const pelangganLama = await prisma.pelanggan.findUnique({
      where: { id },
    });

    if (!pelangganLama) {
      return res.status(404).json({
        success: false,
        message: "Pelanggan tidak ditemukan.",
      });
    }

    // =============================
    // CEK KODE PELANGGAN
    // =============================
    if (kodePelanggan) {
      const cekKode = await prisma.pelanggan.findFirst({
        where: {
          kodePelanggan: kodePelanggan.trim(),
          NOT: {
            id,
          },
        },
      });

      if (cekKode) {
        return res.status(400).json({
          success: false,
          message: "Kode Pelanggan sudah digunakan.",
        });
      }
    }

    // =============================
    // CEK EMAIL
    // =============================
    if (email && email.trim() !== "") {
      const cekEmail = await prisma.pelanggan.findFirst({
        where: {
          email: email.trim(),
          NOT: {
            id,
          },
        },
      });

      if (cekEmail) {
        return res.status(400).json({
          success: false,
          message: "Email sudah digunakan.",
        });
      }
    }

    // =============================
    // CEK PAKET
    // =============================
    if (paketId) {
      const paket = await prisma.paket.findUnique({
        where: {
          id: Number(paketId),
        },
      });

      if (!paket) {
        return res.status(404).json({
          success: false,
          message: "Paket tidak ditemukan.",
        });
      }
    }

    // =============================
    // UPDATE DATA
    // =============================
    const pelanggan = await prisma.pelanggan.update({
      where: {
        id,
      },
      data: {
        kodePelanggan: kodePelanggan
          ? kodePelanggan.trim()
          : pelangganLama.kodePelanggan,

        nama: nama
          ? nama.trim()
          : pelangganLama.nama,

        alamat: alamat
          ? alamat.trim()
          : pelangganLama.alamat,

        noHp: noHp
          ? noHp.trim()
          : pelangganLama.noHp,

        email:
          email !== undefined
            ? (email.trim() === "" ? null : email.trim())
            : pelangganLama.email,

        paketId: paketId
          ? Number(paketId)
          : pelangganLama.paketId,

        status: status
          ? status
          : pelangganLama.status,
      },
      include: {
        paket: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Pelanggan berhasil diperbarui.",
      data: pelanggan,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// =============================
// NONAKTIFKAN PELANGGAN
// =============================
exports.nonaktifkan = async (req, res) => {
  try {
    const id = Number(req.params.id);

    // =============================
    // CEK PELANGGAN
    // =============================
    const pelanggan = await prisma.pelanggan.findUnique({
      where: { id },
    });

    if (!pelanggan) {
      return res.status(404).json({
        success: false,
        message: "Pelanggan tidak ditemukan.",
      });
    }

    // =============================
    // CEK TAGIHAN BELUM LUNAS
    // =============================
    const jumlahBelumLunas = await prisma.tagihan.count({
      where: {
        pelangganId: id,
        status: {
          not: "LUNAS",
        },
      },
    });

    if (jumlahBelumLunas > 0) {
      return res.status(400).json({
        success: false,
        message:
          "Pelanggan masih memiliki tagihan yang belum lunas. Lunasi terlebih dahulu sebelum dinonaktifkan.",
      });
    }

    // =============================
    // UBAH STATUS
    // =============================
    const hasil = await prisma.pelanggan.update({
      where: {
        id,
      },
      data: {
        status: "TIDAK AKTIF",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Pelanggan berhasil dinonaktifkan.",
      data: hasil,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// AKTIFKAN PELANGGAN
// =============================
exports.aktifkan = async (req, res) => {
  try {
    const id = Number(req.params.id);

    // =============================
    // CEK PELANGGAN
    // =============================
    const pelanggan = await prisma.pelanggan.findUnique({
      where: { id },
    });

    if (!pelanggan) {
      return res.status(404).json({
        success: false,
        message: "Pelanggan tidak ditemukan.",
      });
    }

    // =============================
    // UBAH STATUS
    // =============================
    const hasil = await prisma.pelanggan.update({
      where: {
        id,
      },
      data: {
        status: "AKTIF",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Pelanggan berhasil diaktifkan kembali.",
      data: hasil,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};