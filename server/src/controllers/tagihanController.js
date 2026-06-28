const prisma = require("../config/prisma");

// =======================================
// CREATE TAGIHAN (SATU PELANGGAN)
// =======================================
exports.create = async (req, res) => {
  try {
    let { pelangganId, bulan, tahun, jatuhTempo } = req.body;

    // ==========================
    // VALIDASI
    // ==========================
    if (!pelangganId || !bulan || !tahun || !jatuhTempo) {
      return res.status(400).json({
        success: false,
        message: "Semua field wajib diisi",
      });
    }

    pelangganId = Number(pelangganId);
    tahun = Number(tahun);

    if (isNaN(pelangganId) || isNaN(tahun)) {
      return res.status(400).json({
        success: false,
        message: "Data tidak valid",
      });
    }

    const date = new Date(jatuhTempo);

    if (isNaN(date.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Tanggal jatuh tempo tidak valid",
      });
    }

    // ==========================
    // CEK PELANGGAN
    // ==========================
    const pelanggan = await prisma.pelanggan.findUnique({
      where: {
        id: pelangganId,
      },
      include: {
        paket: true,
      },
    });

    if (!pelanggan) {
      return res.status(404).json({
        success: false,
        message: "Pelanggan tidak ditemukan",
      });
    }

    if (!pelanggan.paket) {
      return res.status(400).json({
        success: false,
        message: "Pelanggan belum memiliki paket",
      });
    }

    // ==========================
    // CEK TAGIHAN DUPLIKAT
    // ==========================
    const cek = await prisma.tagihan.findFirst({
      where: {
        pelangganId,
        bulan,
        tahun,
      },
    });

    if (cek) {
      return res.status(400).json({
        success: false,
        message: "Tagihan bulan ini sudah ada",
      });
    }

    // ==========================
    // SIMPAN TAGIHAN
    // ==========================
    const tagihan = await prisma.tagihan.create({
      data: {
        pelangganId,
        bulan,
        tahun,
        jatuhTempo: date,
        total: pelanggan.paket.harga,
        status: "BELUM BAYAR",
      },
    });

    return res.status(201).json({
      success: true,
      message: "Tagihan berhasil dibuat",
      data: tagihan,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// GENERATE TAGIHAN SEMUA PELANGGAN
// =======================================
exports.generate = async (req, res) => {
  try {

    let { bulan, tahun, jatuhTempo } = req.body;

    // ==========================
    // VALIDASI
    // ==========================
    if (!bulan || !tahun || !jatuhTempo) {
      return res.status(400).json({
        success: false,
        message: "Bulan, Tahun, dan Jatuh Tempo wajib diisi",
      });
    }

    tahun = Number(tahun);

    if (isNaN(tahun)) {
      return res.status(400).json({
        success: false,
        message: "Tahun tidak valid",
      });
    }

    const date = new Date(jatuhTempo);

    if (isNaN(date.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Tanggal jatuh tempo tidak valid",
      });
    }

    // ==========================
    // AMBIL SEMUA PELANGGAN
    // ==========================
    const pelangganList = await prisma.pelanggan.findMany({
      include: {
        paket: true,
      },
    });

    let berhasil = 0;
    let dilewati = 0;

    for (const pelanggan of pelangganList) {

      // Lewati jika belum punya paket
      if (!pelanggan.paket) {
        dilewati++;
        continue;
      }

      // Cek apakah tagihan sudah ada
      const cek = await prisma.tagihan.findFirst({
        where: {
          pelangganId: pelanggan.id,
          bulan,
          tahun,
        },
      });

      if (cek) {
        dilewati++;
        continue;
      }

      await prisma.tagihan.create({
        data: {
          pelangganId: pelanggan.id,
          bulan,
          tahun,
          jatuhTempo: date,
          total: pelanggan.paket.harga,
          status: "BELUM BAYAR",
        },
      });

      berhasil++;
    }

    return res.status(201).json({
      success: true,
      message: `${berhasil} tagihan berhasil dibuat, ${dilewati} dilewati.`,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// =======================================
// GET ALL TAGIHAN
// =======================================
exports.getAll = async (req, res) => {
  try {
    const data = await prisma.tagihan.findMany({
      include: {
        pelanggan: {
          include: {
            paket: true,
          },
        },
      },
      orderBy: {
        id: "desc",
      },
    });

    return res.json({
      success: true,
      data,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// GET TAGIHAN BY ID
// =======================================
exports.getById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const data = await prisma.tagihan.findUnique({
      where: { id },
      include: {
        pelanggan: {
          include: {
            paket: true,
          },
        },
      },
    });

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Tagihan tidak ditemukan",
      });
    }

    return res.json({
      success: true,
      data,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// UPDATE TAGIHAN
// =======================================
exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);

    let {
      bulan,
      tahun,
      jatuhTempo,
      status,
    } = req.body;

    tahun = Number(tahun);

    const date = new Date(jatuhTempo);

    if (isNaN(date.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Tanggal jatuh tempo tidak valid",
      });
    }

    const cek = await prisma.tagihan.findUnique({
      where: { id },
      include: {
        pelanggan: {
          include: {
            paket: true,
          },
        },
      },
    });

    if (!cek) {
      return res.status(404).json({
        success: false,
        message: "Tagihan tidak ditemukan",
      });
    }

    const updated = await prisma.tagihan.update({
      where: { id },
      data: {
        bulan,
        tahun,
        jatuhTempo: date,
        status,
      },
    });

    return res.json({
      success: true,
      message: "Tagihan berhasil diupdate",
      data: updated,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// LUNASKAN TAGIHAN
// =======================================
exports.lunas = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const cek = await prisma.tagihan.findUnique({
      where: { id },
    });

    if (!cek) {
      return res.status(404).json({
        success: false,
        message: "Tagihan tidak ditemukan",
      });
    }

    const updated = await prisma.tagihan.update({
      where: { id },
      data: {
        status: "LUNAS",
      },
    });

    return res.json({
      success: true,
      message: "Tagihan berhasil dilunaskan",
      data: updated,
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================================
// DELETE TAGIHAN
// =======================================
exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const cek = await prisma.tagihan.findUnique({
      where: { id },
    });

    if (!cek) {
      return res.status(404).json({
        success: false,
        message: "Tagihan tidak ditemukan",
      });
    }

    await prisma.tagihan.delete({
      where: { id },
    });

    return res.json({
      success: true,
      message: "Tagihan berhasil dihapus",
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};