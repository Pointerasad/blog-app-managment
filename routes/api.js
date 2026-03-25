const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController.js");
const authVerification = require("../middlewares/authVerification.js");
const blogController = require("../controllers/blogController.js");

//============for user api==================
router.post("/user-register", userController.register);
router.post("/user-login", userController.login);
router.get("/user-logout",authVerification ,userController.logout);
router.put("/profile-update/:email_id",authVerification ,userController.update);

//============for blog api==================
router.post("/create-blog",authVerification, blogController.createBlog);
router.get("/all-blog/:category_id/:brand_id/:per_page/:page_no", blogController.allBlog);
router.get("/single-blog/:id" ,blogController.singleBlog);
router.put("/update-blog/:id",authVerification ,blogController.updateBlog);
router.delete("/delete-blog/:id",authVerification ,blogController.deleteBlog);

module.exports =router;