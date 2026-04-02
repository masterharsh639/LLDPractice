module.exports = (sequelize, DataTypes) => {
  const Passenger = sequelize.define("Passenger", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 0 },
    },
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    gender: {
      type: DataTypes.ENUM("MALE", "FEMALE", "OTHER"),
    },
    bookingId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  });

  Passenger.associate = function (models) {
    Passenger.belongsTo(models.Booking, {
      foreignKey: "bookingId",
      as: "booking",
    });
  };

  return Passenger;
};