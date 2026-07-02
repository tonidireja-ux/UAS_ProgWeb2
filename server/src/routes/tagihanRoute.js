const express = require("express");
const router = express.Router();

const tagihanController = require("../controllers/tagihanController");

// Generate tagihan untuk semua pelanggan
router.post("/generate", tagihanController.generate);

// Ambil semua tagihan
router.get("/", tagihanController.getAll);

// Ambil tagihan berdasarkan ID
router.get("/:id", tagihanController.getById);

// Buat tagihan baru
router.post("/", tagihanController.create);

// Update tagihan
router.put("/:id", tagihanController.update);

// Pelunasan tagihan
router.put("/:id/lunas", tagihanController.lunas);

// Hapus tagihan
router.delete("/:id", tagihanController.remove);

module.exports = router;