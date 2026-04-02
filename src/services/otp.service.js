
let twilioClient = null;

try {
  const twilio = require("twilio");

  if (
    process.env.TWILIO_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_PHONE
  ) {
    twilioClient = twilio(
      process.env.TWILIO_SID,
      process.env.TWILIO_AUTH_TOKEN
    );
  }
} catch (err) {
  console.warn("⚠️ Twilio not configured");
}

class OTPService {
  constructor(otpRepository) {
    this.otpRepository = otpRepository;
  }

  generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  async sendOTP(phone) {
    const otp = this.generateOTP();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await this.otpRepository.createOTP({ phone, otp, expiresAt });

    // ✅ If Twilio configured → send SMS
    if (twilioClient) {
      await twilioClient.messages.create({
        body: `Your OTP is ${otp}. Valid for 5 minutes.`,
        from: process.env.TWILIO_PHONE,
        to: phone,
      });
    }
    return true;
  }

  async verifyOTP(phone, otpInput) {
    const record = await this.otpRepository.findValidOTP(phone);
    if (!record) throw new Error("OTP expired or not found");
    if (record.otp !== otpInput) throw new Error("Invalid OTP");

    await this.otpRepository.deleteOTP(record.id);
    return true;
  }
}

module.exports = OTPService;