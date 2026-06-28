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
        message: "tagihanId dan jumlah wajib diisi",
      });
    }

    const tagihan = await prisma.tagihan.findUnique({
      where: { id: Number(tagihanId) },
    });

    if (!tagihan) {
      return res.status(404).json({
        success: false,
        message: "Tagihan tidak ditemukan",
      });
    }

    const pembayaran = await prisma.pembayaran.create({
      data: {
        tagihanId: Number(tagihanId),
        jumlah: Number(jumlah),
        metode,
      },
    });

    // 🔥 FIX LOGIC LUNAS
    if (Number(jumlah) >= Number(tagihan.total)) {
      await prisma.tagihan.update({
        where: { id: Number(tagihanId) },
        data: {
          status: "LUNAS",
        },
      });
    }

    return res.status(201).json({
      success: true,
      message: "Pembayaran berhasil",
      data: pembayaran,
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
            pelanggan: true,
          },
        },
      },
      orderBy: { id: "asc" },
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
// DELETE PEMBAYARAN
// =============================
exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const cek = await prisma.pembayaran.findUnique({
      where: { id },
    });

    if (!cek) {
      return res.status(404).json({
        success: false,
        message: "Pembayaran tidak ditemukan",
      });
    }

    await prisma.pembayaran.delete({
      where: { id },
    });

    return res.json({
      success: true,
      message: "Pembayaran dihapus",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};