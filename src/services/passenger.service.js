class PassengerService {
  constructor(passengerRepository) {
    this.passengerRepository = passengerRepository;
  }

  async createPassenger(data) {
    return this.passengerRepository.createPassenger(data);
  }

  async getPassengerById(id) {
    return this.passengerRepository.getPassengerById(id);
  }

  async getAllPassengers(query) {
    return this.passengerRepository.getAllPassengers(query);
  }

  async updatePassenger(id, data) {
    return this.passengerRepository.updatePassenger(id, data);
  }

  async deletePassenger(id) {
    return this.passengerRepository.deletePassenger(id);
  }
}

module.exports = PassengerService;
``