class FlightService {
    constructor(flightRepository, airportRepository) {
        this.flightRepository = flightRepository;
        this.airportRepository = airportRepository;
    }

    async createFlight(data) {
        const airport = await this.airportRepository.getAirportById(data.airportId);
        if (!airport) {
            throw new Error("Airport not found");
        }
        return await this.flightRepository.createFlight(data);
    }

    // ✅ GET ALL (pagination)
    async getFlights(page = 1, size = 10) {
        const limit = size;
        const offset = (page - 1) * size;

        return await this.flightRepository.getAllFlights({ limit, offset });
    }

    // ✅ GET BY ID
    async getFlightById(id) {
        return await this.flightRepository.getFlightById(id);
    }

    // ✅ DELETE
    async deleteFlight(id) {
        return await this.flightRepository.deleteFlight(id);
    }
}

module.exports = FlightService;