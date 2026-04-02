class FlightRepository {
    constructor(FlightModel) {
        console.log("Flight model in repository", FlightModel);
        this.Flight = FlightModel;
    }


    async createFlight(data, transaction = null) {
        return await this.Flight.create(data, { transaction });
    }

    async getAllFlights({ limit, offset }) {
        return await this.Flight.findAll({ limit, offset });
    }

    async updateFlight(id, data, transaction = null) {
        const flight = await this.Flight.findByPk(id);
        if (!flight) {
            throw new Error("Flight not found");
        }
        return await flight.update(data, { transaction });
    }

    async deleteFlight(id, transaction = null) {
        const flight = await this.Flight.findByPk(id);
        if (!flight) {
            throw new Error("Flight not found");
        }
        return await flight.destroy({ transaction });
    }
}

module.exports = FlightRepository;