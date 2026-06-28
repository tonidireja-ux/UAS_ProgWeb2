const prisma = require("../config/prisma");

// CREATE PAKET
exports.create = async (req, res) => {
  try {
    const { nama, harga } = req.body;

    const paket = await prisma.paket.create({
      data: {
        nama,
        harga: Number(harga),
      },
    });

    return res.status(201).json({
      success: true,
      data: paket,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL
exports.getAll = async (req, res) => {
  const data = await prisma.paket.findMany({
    orderBy: { id: "asc" },
  });

  return res.json({
    success: true,
    data,
  });
};

// GET BY ID
exports.getById = async (req, res) => {
  const id = Number(req.params.id);

  const data = await prisma.paket.findUnique({
    where: { id },
  });

  return res.json({
    success: true,
    data,
  });
};

// UPDATE
exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { nama, harga } = req.body;

    const paket = await prisma.paket.update({
      where: { id },
      data: {
        nama,
        harga: Number(harga),
      },
    });

    return res.json({
      success: true,
      data: paket,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE
exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.paket.delete({
      where: { id },
    });

    return res.json({
      success: true,
      message: "Paket berhasil dihapus",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};