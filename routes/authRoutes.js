const express = require("express");
const router = express.Router();
const { shopLogin } = require("../controllers/shopAuthController");

router.post("/login", shopLogin);

module.exports = router;
