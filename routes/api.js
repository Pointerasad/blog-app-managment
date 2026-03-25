const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController.js");
const authVerification = require("../middlewares/authVerification.js");

//============for user api==================
router.post("/user-register", userController.register);
router.post("/user-login", userController.login);
router.get("/user-logout",authVerification ,userController.logout);
router.put("/profile-update/:email_id",authVerification ,userController.update);


module.exports =router;