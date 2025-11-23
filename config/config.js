require("dotenv").config();
exports.config = {
  port: process.env.PORT || 50111,
  environment: process.env.ENVOIRMENT,
  developmentUrl: process.env.DEVELOPMENT_URI,
  productionUrl: process.env.PRODUCTION_URI,
  production: "PRODUCTION",
};