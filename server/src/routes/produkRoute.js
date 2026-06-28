const express = require("express");
const router = express.Router();

const produkController = require("../controllers/produkController");

router.post("/", produkController.create);
router.get("/", produkController.getAll);
router.get("/:id", produkController.getById);
router.put("/:id", produkController.update);
router.delete("/:id", produkController.remove);

module.exports = router;