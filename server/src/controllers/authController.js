const prisma = require("../config/prisma");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// =========================
// REGISTER
// =========================
exports.register = async (req, res) => {
  try {

    const {
      nama,
      username,
      password,
      role,
    } = req.body;

    if (!nama || !username || !password) {
      return res.status(400).json({
        success: false,
        message: "Semua field wajib diisi",
      });
    }

    const cek = await prisma.user.findUnique({
      where: {
        username,
      },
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
      message: "User berhasil dibuat",
      data: user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// =========================
// LOGIN
// =========================
exports.login = async (req, res) => {

  try {

    const {
      username,
      password,
    } = req.body;

    const user = await prisma.user.findUnique({
      where: {
        username,
      },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Username tidak ditemukan",
      });
    }

    const cocok = await bcrypt.compare(
      password,
      user.password
    );

    if (!cocok) {
      return res.status(400).json({
        success: false,
        message: "Password salah",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      "DATABAYAR_SECRET",
      {
        expiresIn: "1d",
      }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        nama: user.nama,
        username: user.username,
        role: user.role,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};