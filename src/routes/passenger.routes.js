const express = require("express");
const router = express.Router();

const { Passenger } = require("../models");
const PassengerRepository = require("../repositories/passenger.repository");
const PassengerService = require("../services/passenger.service");
const PassengerController = require("../controllers/passenger.controller");

// Dependency Injection
const passengerRepository = new PassengerRepository(Passenger);
const passengerService = new PassengerService(passengerRepository);
const passengerController = new PassengerController(passengerService);

// Routes
router.post("/", passengerController.createPassenger);
router.get("/", passengerController.getAllPassengers);
router.get("/:id", passengerController.getPassenger);
router.put("/:id", passengerController.updatePassenger);
router.delete("/:id", passengerController.deletePassenger);

module.exports = router;