const express = require("express");
const router = express.Router();

const konsumenController = require("../controllers/konsumenController");

// TEST ROUTE
router.get("/histori-pembayaran/:kode", (req, res, next) => {
  console.log("ROUTE HISTORI PEMBAYARAN:", req.params.kode);
  next();
}, konsumenController.historiPembayaran);

// histori tagihan
router.get("/histori/:kode", konsumenController.histori);

// cek tagihan
router.get("/:kode", konsumenController.cekTagihan);

module.exports = router;