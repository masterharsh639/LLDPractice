const express = require('express');


const models = require("../models");
const Airport = models.Airport;
const Flight = models.Flight;


const AirportRepository = require('../repositories/airport.repository');
const FlightRepository = require('../repositories/flight.repository');
const FlightService = require('../services/flight.service');
const FlightController = require('../controllers/flight.controller');

const router = express.Router();

const airportRepository = new AirportRepository(Airport);
const flightRepository = new FlightRepository(Flight);
const flightService = new FlightService(flightRepository, airportRepository);
const flightController = new FlightController(flightService);   


router.post("/", flightController.create);
router.get("/", flightController.getAll);
router.delete("/:id", flightController.delete)

module.exports =  router;


