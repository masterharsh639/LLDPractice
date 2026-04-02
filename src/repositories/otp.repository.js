class OTPRepository {
  constructor(OTPModel) {
    this.OTP = OTPModel;
  }

  createOTP(data) {
    return this.OTP.create(data);
  }

  findValidOTP(phone) {
    return this.OTP.findOne({
      where: {
        phone,
        expiresAt: { [require("sequelize").Op.gt]: new Date() },
      },
      order: [["createdAt", "DESC"]],
    });
  }

  deleteOTP(id) {
    return this.OTP.destroy({ where: { id } });
  }
}

module.exports = OTPRepository;