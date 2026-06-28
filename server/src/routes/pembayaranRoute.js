const express = require("express");
const router = express.Router();

const pembayaranController = require("../controllers/pembayaranController");

router.post("/", pembayaranController.create);
router.get("/", pembayaranController.getAll);
router.delete("/:id", pembayaranController.remove);

module.exports = router;