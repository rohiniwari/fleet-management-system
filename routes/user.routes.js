
const router = require("express").Router();
const c = require("../controllers/user.controller");
router.post("/signup", c.signup);
module.exports = router;
