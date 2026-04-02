class AirportRepository {
  constructor(AirportModel) {
    this.Airport = AirportModel;
  }

  async createAirport(data) {
    return await this.Airport.create(data);
  }

  async getAllAirports() {
    return await this.Airport.findAll();
  }

  async getAirportById(id) {
    return await this.Airport.findByPk(id);
  }
}

module.exports = AirportRepository;
