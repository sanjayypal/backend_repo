const database = require("./schema");

RegExp.escape = function (s) {
  return s.replace(/[-\\/\\^$*+?.()|[\]{}]/g, "\\$&");
};

module.exports.Create = async (req) => {
  return await database.create(req);
};
module.exports.UserExist = async (req) => {
  return await database.findOne(req);
};
module.exports.AdminExist = async () => {
  return await database.findOne({isAdmin: true});
};

module.exports.findUsersByAge = async (age) => {
  return await database.find({age: age});
}

module.exports.findUserByName = async (name) => {
    return await database.find(
        { $text: { $search: name } },
        { score: { $meta: "textScore" } }
    ).sort({ score: { $meta: "textScore" } });
};

