class FlighController {
    constructor(flightService) {
        this.flightService = flightService;
    }

    create = async (req, res) => {
        try {
            const flight = await this.flightService.createFlight(req.body);
            res.status(201).json(flight);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    getAll = async (req, res) => {
        try {
            const { page = 1, size = 10 } = req.query;
            const flights = await this.flightService.getFlights(Number(page), Number(size));
            res.status(200).json(flights);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }


    delete = async (req, res) => {
        await this.flightService.deleteFlight(req.params.id);
        return res.status(204).send();
    };
}

module.exports = FlighController;