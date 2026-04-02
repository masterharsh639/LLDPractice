const express = require('express');
const router = express.Router();

const { Booking } = require('../models');

// ✅ IMPORTANT: make sure these are default exports (module.exports = ClassName)
const BookingRepository = require('../repositories/booking.repository');
const BookingService = require('../services/booking.service');
const BookingController = require('../controllers/booking.controller');

// ✅ Dependency Injection
const bookingRepository = new BookingRepository(Booking);
const bookingService = new BookingService(bookingRepository);
const bookingController = new BookingController(bookingService);

// ✅ Routes

// Create booking
router.post('/', (req, res) => bookingController.create(req, res));

// Get all bookings
router.get('/', (req, res) => bookingController.getAll(req, res));

// Get booking by ID
router.get('/:id', (req, res) => bookingController.getById(req, res));

// Update booking
router.put('/:id', (req, res) => bookingController.update(req, res));

// Delete booking
router.delete('/:id', (req, res) => bookingController.delete(req, res));

module.exports = router;