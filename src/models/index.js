const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Airport = require("./airport.model")(sequelize, Sequelize.DataTypes);
const Flight = require("./flight.model")(sequelize, Sequelize.DataTypes);
const Airplane = require("./airplane.model")(sequelize, Sequelize.DataTypes);
const Passenger = require("./passenger.model")(sequelize, Sequelize.DataTypes);
const Booking = require("./booking.model")(sequelize, Sequelize.DataTypes);
const User = require("./user.model")(sequelize, Sequelize.DataTypes);

console.log("✅ Flight registered in models:", Flight);

// Associations
Airport.hasMany(Flight, { foreignKey: "airportId" });
Flight.belongsTo(Airport, { foreignKey: "airportId" });
Airplane.hasMany(Flight, { foreignKey: "airplaneId" });
Flight.belongsTo(Airplane, { foreignKey: "airplaneId" });
Flight.belongsToMany(Passenger, { through: Booking, foreignKey: "flightId" });
Passenger.belongsToMany(Flight, { through: Booking, foreignKey: "passengerId" });

module.exports = {
  sequelize,
  Sequelize,
  Airport,
  Flight,
  Airplane,
  Passenger,
  Booking,
  User
};
