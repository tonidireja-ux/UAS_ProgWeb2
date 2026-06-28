const prisma = require("../config/prisma");

exports.test = async (req, res) => {
  try {
    await prisma.$connect();

    res.json({
      success: true,
      message: "Koneksi PostgreSQL berhasil",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};