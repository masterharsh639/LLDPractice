class PassengerController {
    constructor(passengerService) {
        this.passengerService = passengerService;
    }

    async createPassenger(req, res) {
        try {
            const passengerData = req.body;
            const newPassenger = await this.passengerService.createPassenger(passengerData);
            res.status(201).json(newPassenger);
        } catch (error) {
            res.status(500).json({ error: 'Failed to create passenger' });
        }
    }

    async getPassenger(req, res) {
        try {
            const passengerId = req.params.id;
            const passenger = await this.passengerService.getPassengerById(passengerId);
            if (!passenger) {
                return res.status(404).json({ error: 'Passenger not found' });
            }
            res.json(passenger);
        } catch (error) {
            res.status(500).json({ error: 'Failed to fetch passenger' });
        }
    }

    async updatePassenger(req, res) {
        try {
            const passengerId = req.params.id;
            const updateData = req.body;
            const updatedPassenger = await this.passengerService.updatePassenger(passengerId, updateData);  
            if (!updatedPassenger) {
                return res.status(404).json({ error: 'Passenger not found' });
            }   
            res.json(updatedPassenger);
        } catch (error) {
            res.status(500).json({ error: 'Failed to update passenger' });
        }
    }

    async deletePassenger(req, res) {
        try {
            const passengerId = req.params.id;
            const deleted = await this.passengerService.deletePassenger(passengerId);
            if (!deleted) {
                return res.status(404).json({ error: 'Passenger not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: 'Failed to delete passenger' });
        }
    }
}

module.exports = PassengerController;