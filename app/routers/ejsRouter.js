const express = require("express");
const ejsController = require("../controllers/ejs/homeController");
const router = express.Router();
router.get("/", ejsController.home);
router.get("/add-user", ejsController.add_user_page);
router.post("/add-userData", ejsController.add_user);

router.get("/add-product", ejsController.add_product_page);
router.post("/add-productData", ejsController.add_product);

router.get("/edit-product/:id", ejsController.edit_product_page);
router.post("/edit-productData/:id", ejsController.edit_product);

router.get("/deleteproduct/:id", ejsController.deleteProduct);

module.exports = router;
