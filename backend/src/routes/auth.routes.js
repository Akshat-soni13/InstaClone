const express = require("express");
const authController = require("../controllers/auth.controller");
const identifyUser = require("../middleware/identidyUser.middleware");
const authRouter  = express.Router()

authRouter.post("/register", authController.RegsiterController)

authRouter.post("/login",authController.LoginController)

authRouter.get("/get-me",identifyUser,authController.getMeController)

module.exports = authRouter