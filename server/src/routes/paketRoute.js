const express = require("express");
const router = express.Router();

const paketController = require("../controllers/paketController");

router.post("/", paketController.create);
router.get("/", paketController.getAll);
router.get("/:id", paketController.getById);
router.put("/:id", paketController.update);
router.delete("/:id", paketController.remove);

module.exports = router;