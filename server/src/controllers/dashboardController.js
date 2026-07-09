const prisma = require("../config/prisma");

exports.getStats = async (req, res) => {
  try {
    const totalPelanggan = await prisma.pelanggan.count();

    const totalTagihan = await prisma.tagihan.count();
    const bulan = Number(req.query.bulan) || (new Date().getMonth() + 1);
    const tahun = Number(req.query.tahun) || new Date().getFullYear();

    const tanggalAwal = new Date(tahun, bulan - 1, 1);

    const tanggalAkhir = new Date(tahun, bulan, 1);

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
        where: {
          tanggal: {
            gte: tanggalAwal,
            lt: tanggalAkhir,
          },
        },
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