const express = require("express");
const AggController = require("../controllers/api/aggController");
const router = express.Router();
router.post("/p-table", AggController.p_table);

module.exports = router;
