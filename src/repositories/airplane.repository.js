class AirplaneRepository {
  constructor(AirplaneModel) {
    this.Airplane = AirplaneModel;
  }

  async create(data) {
    return await this.Airplane.create(data);
  }

  async findAll() {
    return await this.Airplane.findAll();
  }

  async findById(id) {
    return await this.Airplane.findByPk(id);
  }

  async update(id, data) {
    const airplane = await this.findById(id);
    if (!airplane) return null;
    return await airplane.update(data);
  }

  async delete(id) {
    const airplane = await this.findById(id);
    if (!airplane) return false;
    await airplane.destroy();
    return true;
  }
}

module.exports = AirplaneRepository;