const express = require("express");
const { Airport } = require("../models");

const AirportRepository = require("../repositories/airport.repository");
const AirportService = require("../services/airport.service");
const AirportController = require("../controllers/airport.controller");

const router = express.Router();

// Dependency injection
const airportRepository = new AirportRepository(Airport);
const airportService = new AirportService(airportRepository);
const airportController = new AirportController(airportService);

// ✅ Debug AFTER initialization
console.log("create method:", airportController.create);

// Routes
router.post("/", airportController.create);
router.get("/", airportController.getAll);
router.get("/:id", airportController.getById);

module.exports = router;