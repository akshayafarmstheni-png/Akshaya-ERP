const express = require("express");

const router = express.Router();

const authController = require("./auth.controller");
//const authenticate = require("../../middleware/auth.middleware");
const {
    authenticate
} = require("../../middleware/auth.middleware");
/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

router.post("/register", authController.register);

router.post("/login", authController.login);

router.post("/refresh-token", authController.refreshToken);

/*
|--------------------------------------------------------------------------
| Protected Routes
|--------------------------------------------------------------------------
*/

router.post("/logout", authenticate, authController.logout);

router.get("/profile", authenticate, authController.profile);

router.put("/change-password", authenticate, authController.changePassword);

/*
|--------------------------------------------------------------------------
| Export
|--------------------------------------------------------------------------
*/

module.exports = router;