class AirplaneService {
  constructor(airplaneRepository) {
    this.airplaneRepository = airplaneRepository;
  }

  async createAirplane(data) {
    return await this.airplaneRepository.create(data);
  }

  async getAllAirplanes() {
    return await this.airplaneRepository.findAll();
  }

  async getAirplaneById(id) {
    return await this.airplaneRepository.findById(id);
  }

  async updateAirplane(id, data) {
    return await this.airplaneRepository.update(id, data);
  }

  async deleteAirplane(id) {
    return await this.airplaneRepository.delete(id);
  }
}

module.exports = AirplaneService;