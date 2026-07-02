const express = require("express");
const router = express.Router();

const pelangganController = require("../controllers/pelangganController");

// =============================
// CREATE
// =============================
router.post("/", pelangganController.create);

// =============================
// GET ALL
// =============================
router.get("/", pelangganController.getAll);

// =============================
// GET BY KODE PELANGGAN
// =============================
router.get("/kode/:kodePelanggan", pelangganController.getByKode);

// =============================
// GET BY ID
// =============================
router.get("/:id", pelangganController.getById);

// =============================
// UPDATE
// =============================
router.put("/:id", pelangganController.update);

// =============================
// NONAKTIFKAN PELANGGAN
// =============================
router.put("/nonaktif/:id", pelangganController.nonaktifkan);

// =============================
// AKTIFKAN PELANGGAN
// =============================
router.put("/aktif/:id", pelangganController.aktifkan);

module.exports = router;