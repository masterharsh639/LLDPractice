class BookingRepository {
    constructor(BookingModel) {
        this.Booking = BookingModel;
    }

    async create(data){
        return await this.Booking.create(data);
    }

    async findAll(){
        return await this.Booking.findAll();
    }

    async findById(id){
        return await this.Booking.findByPk(id);
    }

    async update(id, data){
        const booking = await this.findById(id);
        if(!booking) return null;
        return await booking.update(data);
    }

    async delete(id){
        const booking = await this.findById(id);
        if(!booking) return false;
        await booking.destroy();
        return true;
    }
}

module.exports = BookingRepository;