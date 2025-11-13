const sequelize = require("./utils/db");
require("./models/Appointment");

(async () => {
    try {
        await sequelize.sync({ alter: true });
        console.log("Tables created/updated successfully");
        process.exit();
    } catch (error) {
        console.error(error);
    }
})();
