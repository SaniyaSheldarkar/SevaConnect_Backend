const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("sevaconnect", "root", "root123", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;
