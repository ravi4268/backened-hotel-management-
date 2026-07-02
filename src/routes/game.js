const express = require("express");
const router = express.Router();
const controller = require("../controllers/gameController");

router.post("/", controller.createGameZone);
router.get("/", controller.getGameZones);
router.get("/:id", controller.getGameZoneById);
router.put("/:id", controller.updateGameZone);
router.delete("/:id", controller.deleteGameZone);

module.exports = router;