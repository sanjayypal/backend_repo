const mongoose = require("mongoose");
const { config } = require("../config/config");
const { serverResponseMessage } = require("../config/messages");

const connectToDatabase = async () => {
  try {
    let dbString = config.developmentUrl;
    if (config.environment === config.production) {
      dbString = config.productionUrl;
    }

    await mongoose.connect(dbString);
    return serverResponseMessage.DB_CONNECTED;
  } catch (error) {
    throw error;
  }
};

module.exports = connectToDatabase;
