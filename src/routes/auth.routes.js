const express = require("express");
const { User } = require("../models");

const UserRepository = require("../repositories/user.repository");
const AuthService = require("../services/auth.service");
const AuthController = require("../controllers/auth.controller");

const router = express.Router();

const userRepo = new UserRepository(User);
const authService = new AuthService(userRepo);
const authController = new AuthController(authService);

router.post("/register", authController.register);
router.post("/login", authController.login);

module.exports = router;