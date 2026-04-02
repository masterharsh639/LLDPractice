require("events").EventEmitter.defaultMaxListeners = 50;
const express = require("express");
require("dotenv").config();
const { sequelize } = require("./models");
const airportRoutes = require("./routes/airport.routes");
const flightRoutes = require("./routes/flight.routes");
const airplaneRoutes = require("./routes/airplane.routes");
const authRoutes = require("./routes/auth.routes");
const passengerRoutes = require("./routes/passenger.routes");
const bookingRoutes = require("./routes/booking.routes");
const otpRoutes = require("./routes/otp.routes");
const app = express();
app.use(express.json());

app.use("/api/airports", airportRoutes);
app.use("/api/flights", flightRoutes);
app.use("/api/airplanes", airplaneRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/passengers", passengerRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/otp", otpRoutes);

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });
  } catch (err) {
    console.error(err);
  }
})();

app.listen(3000, () => {
  console.log("Server running on port 3000");
});