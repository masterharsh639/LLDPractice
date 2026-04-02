const express = require("express");
const router = express.Router();

const { Airplane } = require("../models");
const AirplaneRepository = require("../repositories/airplane.repository");
const AirplaneService = require("../services/airplane.service");
const AirplaneController = require("../controllers/airplane.controller");

// DI
const airplaneRepository = new AirplaneRepository(Airplane);
const airplaneService = new AirplaneService(airplaneRepository);
const airplaneController = new AirplaneController(airplaneService);

// Routes (clean REST naming)
router.post("/", airplaneController.create);
router.get("/", airplaneController.getAll);
router.get("/:id", airplaneController.getById);
router.put("/:id", airplaneController.update);
router.delete("/:id", airplaneController.delete);

module.exports = router;