require("events").EventEmitter.defaultMaxListeners = 50;
const express = require("express");
require("dotenv").config();
const { sequelize } = require("./models");
const airportRoutes = require("./routes/airport.routes");
const flightRoutes = require("./routes/flight.routes");
const airplaneRoutes = require("./routes/airplane.routes");
const authRoutes = require("./routes/auth.routes");
const passengerRoutes = require("./routes/passenger.routes");

const app = express();
app.use(express.json());

app.use("/api/airports", airportRoutes);
app.use("/api/flights", flightRoutes);
app.use("/api/airplanes", airplaneRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/passengers",passengerRoutes);

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log("DB synced");
  } catch (err) {
    console.error(err);
  }
})();

app.listen(3000, () => {
  console.log("Server running on port 3000");
});