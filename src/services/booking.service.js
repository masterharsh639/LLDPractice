class BookingService {
    constructor(bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    async createBooking(bookingData) {
        return await this.passengerRepository.create(bookingData);
    }

    async getAllBookings() {
        return await this.bookingRepository.findAll();
    }

    async getBookingById(id) {
        return await this.bookingRepository.findById(id);
    }

    async updateBooking(id, bookingData) {
        return await this.bookingRepository.update(id, bookingData);
    }

    async deleteBooking(id) {
        return await this.bookingRepository.delete(id);
    }
}

module.exports = BookingService;