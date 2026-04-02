class OTPController {
  constructor(otpService) {
    this.otpService = otpService;
  }

  sendOTP = async (req, res) => {
    try {
      const { phone } = req.body;
      await this.otpService.sendOTP(phone);
      res.json({ message: "OTP sent successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  };

  verifyOTP = async (req, res) => {
    try {
      const { phone, otp } = req.body;
      await this.otpService.verifyOTP(phone, otp);
      res.json({ message: "OTP verified successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  };
}

module.exports = OTPController;