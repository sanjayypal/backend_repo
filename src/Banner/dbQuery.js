const database = require("./schema");

RegExp.escape = function (s) {
  return s.replace(/[-\\/\\^$*+?.()|[\]{}]/g, "\\$&");
};

module.exports.Create = async (req) => {
  return await database.create(req);
};
module.exports.RecordExist = async (req) => {
  return await database.findOne(req);
};