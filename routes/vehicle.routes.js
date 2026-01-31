
const router = require("express").Router();
const c = require("../controllers/vehicle.controller");
const rateLimiter = require("../middlewares/rateLimiter");

router.post("/add", rateLimiter, c.addVehicle);
router.patch("/assign-driver/:vehicleId", c.assignDriver);
router.get("/:vehicleId", c.getVehicle);

module.exports = router;
