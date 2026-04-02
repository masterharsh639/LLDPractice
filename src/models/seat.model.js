module.exports = (sequelize, DataTypes) => {
  const Seat = sequelize.define(
    "Seat",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      seatNumber: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      type: {
        type: DataTypes.ENUM("ECONOMY", "BUSINESS", "FIRST"),
        allowNull: false,
      },
      airplaneId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {}
  );

  Seat.associate = function (models) {
    Seat.belongsTo(models.Airplane, {
      foreignKey: "airplaneId",
      as: "airplane",
    });
  };

  return Seat;
};