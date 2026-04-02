class PassengerRepository {
  constructor(PassengerModel) {
    this.Passenger = PassengerModel;
  }

  async createPassenger(data, transaction = null) {
    return this.Passenger.create(data, { transaction });
  }

  async getPassengerById(id) {
    return this.Passenger.findByPk(id);
  }

  async getAllPassengers({ limit = 10, offset = 0 }) {
    return this.Passenger.findAll({ limit, offset });
  }

  async updatePassenger(id, data, transaction = null) {
    const passenger = await this.Passenger.findByPk(id);
    if (!passenger) return null;

    return passenger.update(data, { transaction });
  }

  async deletePassenger(id, transaction = null) {
    const passenger = await this.Passenger.findByPk(id);
    if (!passenger) return null;

    await passenger.destroy({ transaction });
    return true;
  }
}

module.exports = PassengerRepository;