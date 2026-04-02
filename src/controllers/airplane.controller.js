class AirplaneController {
  constructor(airplaneService) {
    this.airplaneService = airplaneService;
  }

  create = async (req, res) => {
    try {
      const airplane = await this.airplaneService.createAirplane(req.body);
      return res.status(201).json(airplane);
    } catch (error) {
      return res.status(500).json({ error: "Failed to create airplane" });
    }
  };

  getAll = async (req, res) => {
    try {
      const airplanes = await this.airplaneService.getAllAirplanes();
      return res.status(200).json(airplanes);
    } catch (error) {
      return res.status(500).json({ error: "Failed to fetch airplanes" });
    }
  };

  getById = async (req, res) => {
    try {
      const airplane = await this.airplaneService.getAirplaneById(req.params.id);
      if (!airplane) {
        return res.status(404).json({ error: "Airplane not found" });
      }
      return res.status(200).json(airplane);
    } catch (error) {
      return res.status(500).json({ error: "Failed to fetch airplane" });
    }
  };

  update = async (req, res) => {
    try {
      const updated = await this.airplaneService.updateAirplane(
        req.params.id,
        req.body
      );
      if (!updated) {
        return res.status(404).json({ error: "Airplane not found" });
      }
      return res.status(200).json(updated);
    } catch (error) {
      return res.status(500).json({ error: "Failed to update airplane" });
    }
  };

  delete = async (req, res) => {
    try {
      const deleted = await this.airplaneService.deleteAirplane(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Airplane not found" });
      }
      return res.status(200).json({ message: "Airplane deleted" });
    } catch (error) {
      return res.status(500).json({ error: "Failed to delete airplane" });
    }
  };
}

module.exports = AirplaneController;