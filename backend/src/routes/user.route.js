const express = require("express");
const router = express.Router();
const controller = require("../controllers/user.controller");
const middleware = require("../middleware/auth.middleware")

router.post("/register", controller.register);
router.post("/login", controller.login);
router.get("/logout", controller.logout);
router.post("/profile", middleware.isLogin, controller.postImage);
router.delete("/profile", middleware.isLogin, controller.deletePost);
router.get("/profile", middleware.isLogin, controller.getPostImage);
router.post("/userlogo", middleware.isLogin, controller.userlogo);

module.exports = router;
