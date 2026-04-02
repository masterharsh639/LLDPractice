class BookingController {
  constructor(bookingService) {
    this.bookingService = bookingService;
  }

  create = async (req, res) => {
    try {
      const booking = await this.bookingService.createBooking(req.body);
      res.status(201).json(booking);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  getAll = async (req,res) => {
    try {
        const bookings = await this.bookingService.getAllBookings();
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch bookings" })
    }
    }   

    getById = async (req, res) => { 
        try {   
            const booking = await this.bookingService.getBookingById(req.params.id);    
            if (!booking) {
                return res.status(404).json({ error: "Booking not found" });
            }
            res.status(200).json(booking);
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch booking" });
        }
    }

    delete = async (req, res) => {
        try {
            const deleted = await this.bookingService.deleteBooking(req.params.id);
            if (!deleted) {
                return res.status(404).json({ error: "Booking not found" });
            }
            res.status(200).json({ message: "Booking deleted" });
        } catch (error) {
            res.status(500).json({ error: "Failed to delete booking" });
        }
    }
}

module.exports = BookingController;
