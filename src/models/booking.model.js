module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define(
    "Booking",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      status: {
        type: DataTypes.ENUM("PENDING", "CONFIRMED", "CANCELLED"),
        allowNull: false,
        defaultValue: "PENDING",
      },

      totalCost: {
        type: DataTypes.FLOAT,
        allowNull: false,
        validate: {
          min: 0,
        },
      },

      // ✅ MUST: Booking should belong to a Flight
      flightId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      // ✅ Optional: who made the booking
      userId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      }
    },
    {}
  );

  Booking.associate = function (models) {

    // ✅ Booking → Flight (Many bookings can belong to one flight)
    Booking.belongsTo(models.Flight, {
      foreignKey: "flightId",
      as: "flight",
    });

    // ✅ Booking → Passenger (One booking has many passengers)
    Booking.hasMany(models.Passenger, {
      foreignKey: "bookingId",
      as: "passengers",
    });

    // ✅ Optional: Booking → User
    Booking.belongsTo(models.User, {
      foreignKey: "userId",
      as: "user",
    });

  };

  return Booking;
};