class PassengerService {
    constructor(passengerRepository) {
        this.passengerRepository = passengerRepository;
    }

    async createPassenger(passengerData) {
        return await this.passengerRepository.create(passengerData);
    }

    async getPassengerById(passengerId) {
        return await this.passengerRepository.findById(passengerId);
    }

    async updatePassenger(passengerId, updateData) {
        return await this.passengerRepository.update(passengerId, updateData);
    }

    async deletePassenger(passengerId) {
        return await this.passengerRepository.delete(passengerId);
    }
}

module.exports = PassengerService;