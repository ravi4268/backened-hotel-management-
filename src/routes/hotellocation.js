const express = require("express");
const router = express.Router();
const controller = require("../controllers/hotelLocationController");

router.post("/", controller.createHotelLocation);
router.get("/", controller.getHotelLocations);
router.get("/:id", controller.getHotelLocationById);
router.put("/:id", controller.updateHotelLocation);
router.delete("/:id", controller.deleteHotelLocation);

module.exports = router;