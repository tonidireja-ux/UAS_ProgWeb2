const express = require("express");
const router = express.Router();

const pembayaranController = require("../controllers/pembayaranController");

router.get("/histori", pembayaranController.histori);
router.post("/", pembayaranController.create);
router.get("/", pembayaranController.getAll);
router.delete("/:id", pembayaranController.remove);

module.exports = router;