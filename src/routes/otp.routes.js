const express = require("express");
const router = express.Router();

const { OTP } = require("../models");
const OTPRepository = require("../repositories/otp.repository");
const OTPService = require("../services/otp.service");
const OTPController = require("../controllers/otp.controller");

const otpRepository = new OTPRepository(OTP);
const otpService = new OTPService(otpRepository);
const otpController = new OTPController(otpService);

router.post("/send", otpController.sendOTP);
router.post("/verify", otpController.verifyOTP);

module.exports = router;