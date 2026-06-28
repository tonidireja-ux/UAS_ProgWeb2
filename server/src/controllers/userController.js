const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");

// =======================
// GET ALL USER
// =======================
exports.getAll = async (req, res) => {
  try {
    const data = await prisma.user.findMany({
      orderBy: {
        id: "desc",
      },
      select: {
        id: true,
        nama: true,
        username: true,
        role: true,
      },
    });

    res.json({
      success: true,
      data,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// CREATE USER
// =======================
exports.create = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { nama, username, password, role } = req.body;

    if (!nama || !username || !password) {
      return res.status(400).json({
        success: false,
        message: "Semua field wajib diisi",
      });
    }

    const cek = await prisma.user.findUnique({
      where: { username },
    });

    if (cek) {
      return res.status(400).json({
        success: false,
        message: "Username sudah digunakan",
      });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        nama,
        username,
        password: hash,
        role: role || "ADMIN",
      },
    });

    res.status(201).json({
      success: true,
      message: "User berhasil ditambahkan",
      data: user,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =======================
// DELETE USER
// =======================
exports.remove = async (req, res) => {

  try {

    const id = Number(req.params.id);

    await prisma.user.delete({
      where: {
        id,
      },
    });

    res.json({
      success: true,
      message: "User berhasil dihapus",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};