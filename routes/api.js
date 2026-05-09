// const express = require("express");
// const router = express.Router();

// const userController = require("../controllers/userController.js");
// const authVerification = require("../middlewares/authVerification.js");
// const blogController = require("../controllers/blogController.js");

// // GET /api/news/top
// // GET /api/news?category=politics
// // GET /api/news?category=sports
// // GET /api/news?category=technology
// // GET /api/news?category=business



// //============for authentication api==================
// router.post("/auth/register", userController.register);
// router.post("/auth/login", userController.login);
// router.get("/user-logout",authVerification ,userController.logout);
// router.put("/profile-update/:email_id",authVerification ,userController.update);
// router.put("/auth/me",authVerification ,userController.update);


// //============for user api==================
// router.get("/users/profile", userController.register);
// router.put("/users/profile", userController.register);

// //============for news api==================
// router.get("/news",authVerification, blogController.createBlog);
// router.get("/news/top", blogController.allBlog);
// router.get("/news/:id" ,blogController.singleBlog);
// router.post("/news",authVerification ,blogController.updateBlog);
// router.post("/news/latest",authVerification ,blogController.updateBlog);
// router.put("/news/:id" ,blogController.singleBlog);
// router.delete("/news/:id",authVerification ,blogController.deleteBlog);
// router.get("/news/my-news",authVerification, blogController.createBlog);


// //============for contact api==================
// router.post("/contact", userController.register);
// router.get("/contact", userController.register);
// router.delete("/contact/:id", userController.register);
// module.exports =router;