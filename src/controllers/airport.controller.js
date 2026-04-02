class AirportController {
  constructor(airportService) {
    this.airportService = airportService;
  }

  create = async (req, res) => {
    try {
      const airport = await this.airportService.createAirport(req.body);
      return res.status(201).json(airport);
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };

  getAll = async (req, res) => {
    const airports = await this.airportService.getAirports();
    return res.status(200).json(airports);
  };

  getById = async (req, res) => {
    const airport = await this.airportService.getAirport(req.params.id);
    if (!airport) {
      return res.status(404).json({ message: "Airport not found" });
    }
    return res.status(200).json(airport);
  };

  update = async (req, res) => {
    try {
      const updated = await this.airportService.updateAirport(
        req.params.id,
        req.body
      );

      if (!updated) {
        return res.status(404).json({ message: "Airport not found" });
      }

      return res.status(200).json(updated);
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };

  delete = async (req, res) => {
    try {
      const deleted = await this.airportService.deleteAirport(req.params.id);

      if (!deleted) {
        return res.status(404).json({ message: "Airport not found" });
      }

      return res.status(200).json({ message: "Airport deleted" });
    } catch (error) {
      return res.status(400).json({ message: error.message });
    }
  };
}

module.exports = AirportController; // ✅ MUST BE THIS