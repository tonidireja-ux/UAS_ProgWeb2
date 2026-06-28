const prisma = require("../config/prisma");

exports.getStats = async (req, res) => {
  try {
    const totalPelanggan = await prisma.pelanggan.count();

    const totalTagihan = await prisma.tagihan.count();

    const tagihanLunas = await prisma.tagihan.count({
      where: {
        status: "LUNAS",
      },
    });

    const tagihanBelum = await prisma.tagihan.count({
      where: {
        status: "BELUM BAYAR",
      },
    });

    const totalPendapatan = await prisma.pembayaran.aggregate({
      _sum: {
        jumlah: true,
      },
    });

    res.json({
      success: true,
      data: {
        totalPelanggan,
        totalTagihan,
        tagihanLunas,
        tagihanBelum,
        totalPendapatan: totalPendapatan._sum.jumlah || 0,
      },
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};