const express = require("express");
const UserController = require("../controllers/api/userController");
const router = express.Router();
router.post("/add-user", UserController.addUser);
router.get("/all-user", UserController.getAllUser);

module.exports = router;
