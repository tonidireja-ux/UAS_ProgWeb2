const express = require("express");
const router = express.Router();

const pelangganController = require("../controllers/pelangganController");


router.post("/", pelangganController.create);
router.get("/", pelangganController.getAll);
router.get("/:id", pelangganController.getById);
router.put("/:id", pelangganController.update);
router.delete("/:id", pelangganController.remove);

module.exports = router;