class AirportService {
  constructor(airportRepository) {
    this.airportRepository = airportRepository;
  }

  async createAirport(data) {
    // Example business rule
    if (!data.code || !data.name) {
      throw new Error("Airport code and name are required");
    }

    return await this.airportRepository.createAirport(data);
  }

  async getAirports() {
    return await this.airportRepository.getAllAirports();
  }

  async getAirport(id) {
    return await this.airportRepository.getAirportById(id);
  }
}

module.exports = AirportService;