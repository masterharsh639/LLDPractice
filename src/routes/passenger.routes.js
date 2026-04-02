const express = require('express');
const router = express.Router();

const { Passenger } = require('../models');
const PassengerRepository = require('../repositories/passenger.repository');
const PassengerService = require('../services/passenger.service');
const PassengerController = require('../controllers/passenger.controller');

// DI
const passengerRepository = new PassengerRepository(Passenger);
const passengerService = new PassengerService(passengerRepository);
const passengerController = new PassengerController(passengerService);  

// Routes (clean REST naming)
router.post('/', passengerController.create);
router.get('/', passengerController.getAll);
router.put('/:id', passengerController.update);
router.delete('/:id', passengerController.delete);