const express = require("express");
const router = express.Router();

const tagihanController = require("../controllers/tagihanController");

// ===========================
// GENERATE TAGIHAN
// ===========================
router.post("/generate", tagihanController.generate);

// GET ALL TAGIHAN
// ===========================
router.get("/", tagihanController.getAll);

// ===========================
// GET TAGIHAN BY ID
// ===========================
router.get("/:id", tagihanController.getById);

// ===========================
// CREATE TAGIHAN
// ===========================
router.post("/", tagihanController.create);

// ===========================
// UPDATE TAGIHAN
// ===========================
router.put("/:id", tagihanController.update);

// ===========================
// DELETE TAGIHAN
// ===========================
router.delete("/:id", tagihanController.remove);

module.exports = router;