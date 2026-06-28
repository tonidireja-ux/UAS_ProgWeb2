const prisma = require("../config/prisma");

// CREATE
exports.create = async (req, res) => {
  try {
    const { nama, harga, stok } = req.body;

    const produk = await prisma.produk.create({
      data: {
        nama,
        harga: Number(harga),
        stok: Number(stok),
      },
    });

    return res.status(201).json({
      success: true,
      data: produk,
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
  const data = await prisma.produk.findMany({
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

  const data = await prisma.produk.findUnique({
    where: { id },
  });

  return res.json({
    success: true,
    data,
  });
};

// UPDATE
exports.update = async (req, res) => {
  const id = Number(req.params.id);
  const { nama, harga, stok } = req.body;

  const produk = await prisma.produk.update({
    where: { id },
    data: {
      nama,
      harga: Number(harga),
      stok: Number(stok),
    },
  });

  return res.json({
    success: true,
    data: produk,
  });
};

// DELETE
exports.remove = async (req, res) => {
  const id = Number(req.params.id);

  await prisma.produk.delete({
    where: { id },
  });

  return res.json({
    success: true,
    message: "Produk berhasil dihapus",
  });
};