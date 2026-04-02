// const Sequelize = require("sequelize");
// const sequelize = require("../config/database");

// const Airport = require("./airport.model")(sequelize, Sequelize.DataTypes);
// const Flight = require("./flight.model")(sequelize, Sequelize.DataTypes);
// const Airplane = require("./airplane.model")(sequelize, Sequelize.DataTypes);
// const Passenger = require("./passenger.model")(sequelize, Sequelize.DataTypes);
// const Booking = require("./booking.model")(sequelize, Sequelize.DataTypes);
// const User = require("./user.model")(sequelize, Sequelize.DataTypes);

// console.log("✅ Flight registered in models:", Flight);

// // Associations
// Airport.hasMany(Flight, { foreignKey: "airportId" });
// Flight.belongsTo(Airport, { foreignKey: "airportId" });
// Airplane.hasMany(Flight, { foreignKey: "airplaneId" });
// Flight.belongsTo(Airplane, { foreignKey: "airplaneId" });
// Flight.belongsToMany(Passenger, { through: Booking, foreignKey: "flightId" });
// Passenger.belongsToMany(Flight, { through: Booking, foreignKey: "passengerId" });

// module.exports = {
//   sequelize,
//   Sequelize,
//   Airport,
//   Flight,
//   Airplane,
//   Passenger,
//   Booking,
//   User
// };



const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Airport = require("./airport.model")(sequelize, Sequelize.DataTypes);
const Flight = require("./flight.model")(sequelize, Sequelize.DataTypes);
const Airplane = require("./airplane.model")(sequelize, Sequelize.DataTypes);
const Passenger = require("./passenger.model")(sequelize, Sequelize.DataTypes);
const Booking = require("./booking.model")(sequelize, Sequelize.DataTypes);
const User = require("./user.model")(sequelize, Sequelize.DataTypes);
const OTP = require("./otp.model")(sequelize, Sequelize.DataTypes);
// ---------------- Associations ----------------

// Airport ↔ Flight
Airport.hasMany(Flight, { foreignKey: "airportId" });
Flight.belongsTo(Airport, { foreignKey: "airportId" });

// Airplane ↔ Flight
Airplane.hasMany(Flight, { foreignKey: "airplaneId" });
Flight.belongsTo(Airplane, { foreignKey: "airplaneId" });

// Flight ↔ Booking
Flight.hasMany(Booking, { foreignKey: "flightId", as: "bookings" });
Booking.belongsTo(Flight, { foreignKey: "flightId", as: "flight" });

// Booking ↔ Passenger
Booking.hasMany(Passenger, { foreignKey: "bookingId", as: "passengers" });
Passenger.belongsTo(Booking, { foreignKey: "bookingId", as: "booking" });

// User ↔ Booking
User.hasMany(Booking, { foreignKey: "userId", as: "bookings" });
Booking.belongsTo(User, { foreignKey: "userId", as: "user" });

module.exports = {
  sequelize,
  Sequelize,
  Airport,
  Flight,
  Airplane,
  Passenger,
  Booking,
  User,
  OTP
};