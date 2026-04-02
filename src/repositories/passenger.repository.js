class PassengerRepository {
    constructor(PassengerModel) {
        this.Passenger = PassengerModel;
    }

    async createPassenger(data, transaction = null) {
        return await this.Passenger.create(data, { transaction });
    }
    
    async getAllPassengers({ limit, offset }) {
        return await this.Passenger.findAll({ limit, offset });
    }
    
    async updatePassenger(id, data, transaction = null) {
        const passenger = await this.Passenger.findByPk(id);
        if (!passenger) {
            throw new Error("Passenger not found");
        }
        return await passenger.update(data, { transaction });
    }

    async deletePassenger(id, transaction = null) {
        const passenger = await this.Passenger.findByPk(id);
        if (!passenger) {
            throw new Error("Passenger not found");
        }  
        return await passenger.destroy({ transaction });
    }

}

module.exports = PassengerRepository;