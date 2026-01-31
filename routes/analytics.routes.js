
const router = require("express").Router();
const c = require("../controllers/analytics.controller");
router.get("/", c.analytics);
module.exports = router;
