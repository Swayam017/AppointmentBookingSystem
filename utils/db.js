const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("bookingdb", "root", "Mitaliguli017#", {
    host: "localhost",
    dialect: "mysql"
});

module.exports = sequelize;
