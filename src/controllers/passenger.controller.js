class PassengerController {
  constructor(passengerService) {
    this.passengerService = passengerService;
  }

  createPassenger = async (req, res) => {
    try {
      const passenger = await this.passengerService.createPassenger(req.body);
      res.status(201).json(passenger);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };

  getPassenger = async (req, res) => {
    const passenger = await this.passengerService.getPassengerById(req.params.id);
    if (!passenger) {
      return res.status(404).json({ error: "Passenger not found" });
    }
    res.json(passenger);
  };

  getAllPassengers = async (req, res) => {
    const passengers = await this.passengerService.getAllPassengers(req.query);
    res.json(passengers);
  };

  updatePassenger = async (req, res) => {
    const passenger = await this.passengerService.updatePassenger(
      req.params.id,
      req.body
    );

    if (!passenger) {
      return res.status(404).json({ error: "Passenger not found" });
    }

    res.json(passenger);
  };

  deletePassenger = async (req, res) => {
    const deleted = await this.passengerService.deletePassenger(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Passenger not found" });
    }
    res.status(204).send();
  };
}

module.exports = PassengerController;