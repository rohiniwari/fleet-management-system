
const router = require("express").Router();
const c = require("../controllers/trip.controller");

router.post("/create", c.createTrip);
router.patch("/update/:tripId", c.updateTrip);
router.get("/:tripId", c.getTrip);
router.delete("/delete/:tripId", c.deleteTrip);
router.patch("/end/:tripId", c.endTrip);

module.exports = router;
