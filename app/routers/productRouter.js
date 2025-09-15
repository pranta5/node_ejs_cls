const express = require("express");
const ProductController = require("../controllers/api/productController");
const router = express.Router();
router.post("/add-product", ProductController.addProduct);
router.get("/all-product", ProductController.getAllProduct);

module.exports = router;
