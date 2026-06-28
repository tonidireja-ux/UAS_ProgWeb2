const express = require("express");
const router = express.Router();

const tagihanController = require("../controllers/tagihanController");

// Generate tagihan semua pelanggan
router.post("/generate", tagihanController.generate);

// Create tagihan satu pelanggan
router.post("/", tagihanController.create);

// Ambil semua tagihan
router.get("/", tagihanController.getAll);

// Ambil tagihan berdasarkan ID
router.get("/:id", tagihanController.getById);

// Update tagihan
router.put("/:id", tagihanController.update);

// Pelunasan tagihan
router.put("/:id/lunas", tagihanController.lunas);

// Hapus tagihan
router.delete("/:id", tagihanController.remove);

module.exports = router;