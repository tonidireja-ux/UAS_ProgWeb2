const prisma = require("../config/prisma");

// ===================================
// CEK TAGIHAN PELANGGAN
// ===================================
exports.cekTagihan = async (req, res) => {
  try {
    const { kode } = req.params;

    const pelanggan = await prisma.pelanggan.findUnique({
      where: {
        kodePelanggan: kode,
      },
      include: {
        paket: true,
        tagihan: {
          orderBy: [
            { tahun: "desc" },
            { id: "desc" },
          ],
        },
      },
    });

    if (!pelanggan) {
      return res.status(404).json({
        success: false,
        message: "Kode pelanggan tidak ditemukan",
      });
    }

    const belumLunas = pelanggan.tagihan.filter(
      (t) => t.status !== "LUNAS"
    );

    const totalTagihan = belumLunas.reduce(
      (sum, item) => sum + item.total,
      0
    );

    return res.json({
      success: true,
      pelanggan,
      status: belumLunas.length === 0 ? "LUNAS SEMUA" : "MASIH ADA TAGIHAN",
      totalTagihan,
      tagihan: belumLunas,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// HISTORI TAGIHAN PELANGGAN
// ===================================
exports.histori = async (req, res) => {
  try {
    const { kode } = req.params;

    const pelanggan = await prisma.pelanggan.findUnique({
      where: {
        kodePelanggan: kode,
      },
    });

    if (!pelanggan) {
      return res.status(404).json({
        success: false,
        message: "Pelanggan tidak ditemukan",
      });
    }

    const data = await prisma.tagihan.findMany({
      where: {
        pelangganId: pelanggan.id,
      },
      orderBy: [
        { tahun: "desc" },
        { id: "desc" },
      ],
    });

    return res.json({
      success: true,
      pelanggan,
      data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===================================
// HISTORI PEMBAYARAN PELANGGAN
// ===================================
exports.historiPembayaran = async (req, res) => {
  try {
    const { kode } = req.params;

    const pelanggan = await prisma.pelanggan.findUnique({
      where: {
        kodePelanggan: kode,
      },
    });

    if (!pelanggan) {
      return res.status(404).json({
        success: false,
        message: "Pelanggan tidak ditemukan",
      });
    }

    const histori = await prisma.pembayaran.findMany({
      where: {
        tagihan: {
          pelangganId: pelanggan.id,
        },
      },
      include: {
        tagihan: {
          include: {
            pelanggan: {
              include: {
                paket: true,
              },
            },
          },
        },
      },
      orderBy: {
        tanggal: "desc",
      },
    });

    return res.json({
      success: true,
      data: histori,   // <-- PERBAIKAN DI SINI
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

