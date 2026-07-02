const prisma = require("../config/prisma");

// =============================
// CREATE PEMBAYARAN
// =============================
exports.create = async (req, res) => {
  try {
    const { tagihanId, jumlah, metode } = req.body;

    if (!tagihanId || !jumlah) {
      return res.status(400).json({
        success: false,
        message: "Tagihan dan jumlah wajib diisi",
      });
    }

    const tagihan = await prisma.tagihan.findUnique({
      where: {
        id: Number(tagihanId),
      },
    });

    if (!tagihan) {
      return res.status(404).json({
        success: false,
        message: "Tagihan tidak ditemukan",
      });
    }

    if (tagihan.status === "LUNAS") {
      return res.status(400).json({
        success: false,
        message: "Tagihan sudah lunas",
      });
    }

    // simpan pembayaran
    const pembayaran = await prisma.pembayaran.create({
      data: {
        tagihanId: Number(tagihanId),
        jumlah: Number(jumlah),
        metode,
      },
    });

    // hitung total pembayaran
    const totalBayar = await prisma.pembayaran.aggregate({
      where: {
        tagihanId: Number(tagihanId),
      },
      _sum: {
        jumlah: true,
      },
    });

    const sudahBayar = totalBayar._sum.jumlah || 0;

    // update status tagihan
    await prisma.tagihan.update({
      where: {
        id: Number(tagihanId),
      },
      data: {
        status: sudahBayar >= tagihan.total ? "LUNAS" : "BELUM_LUNAS",
      },
    });

    return res.status(201).json({
      success: true,
      message: "Pembayaran berhasil",
      data: pembayaran,
      totalPembayaran: sudahBayar,
      sisa: Math.max(tagihan.total - sudahBayar, 0),
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// GET ALL PEMBAYARAN
// =============================
exports.getAll = async (req, res) => {
  try {
    const data = await prisma.pembayaran.findMany({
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
      data,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =============================
// HISTORI PEMBAYARAN
// =============================
exports.histori = async (req, res) => {
  try {
    const enamBulanLalu = new Date();
    enamBulanLalu.setMonth(enamBulanLalu.getMonth() - 6);

    const data = await prisma.pembayaran.findMany({
      where: {
        tanggal: {
          gte: enamBulanLalu,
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
      message: "Histori pembayaran 6 bulan terakhir",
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

// =============================
// DELETE PEMBAYARAN
// =============================
exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const pembayaran = await prisma.pembayaran.findUnique({
      where: { id },
    });

    if (!pembayaran) {
      return res.status(404).json({
        success: false,
        message: "Pembayaran tidak ditemukan",
      });
    }

    const tagihan = await prisma.tagihan.findUnique({
      where: {
        id: pembayaran.tagihanId,
      },
    });

    await prisma.pembayaran.delete({
      where: { id },
    });

    // hitung ulang total pembayaran
    const totalBayar = await prisma.pembayaran.aggregate({
      where: {
        tagihanId: pembayaran.tagihanId,
      },
      _sum: {
        jumlah: true,
      },
    });

    const sudahBayar = totalBayar._sum.jumlah || 0;

    await prisma.tagihan.update({
      where: {
        id: pembayaran.tagihanId,
      },
      data: {
        status: sudahBayar >= tagihan.total ? "LUNAS" : "BELUM_LUNAS",
      },
    });

    return res.json({
      success: true,
      message: "Pembayaran berhasil dihapus",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};