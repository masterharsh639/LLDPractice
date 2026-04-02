module.exports = (sequelize, DataTypes) => {
  const Flight = sequelize.define(
    "Flight",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      flightNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      departureTime: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      arrivalTime: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      departureAirportId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      arrivalAirportId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      price: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
    },
    {
      tableName: "flights",
      timestamps: true,
      paranoid: true,
      validate: {
        isValidTime() {
          if (this.arrivalTime <= this.departureTime) {
            throw new Error("Arrival must be after departure");
          }
        },
      },
    }
  );

  Flight.associate = function (models) {
    Flight.belongsTo(models.Airport, {
      foreignKey: "departureAirportId",
      as: "departureAirport",
    });

    Flight.belongsTo(models.Airport, {
      foreignKey: "arrivalAirportId",
      as: "arrivalAirport",
    });

    Flight.hasMany(models.Booking, {
      foreignKey: "flightId",
      as: "bookings",
    });
  };

  return Flight;
};