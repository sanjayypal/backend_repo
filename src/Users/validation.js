const Joi = require("joi");

const userRegisterValidator = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  age: Joi.number().integer().min(0).required(),
  password: Joi.string().min(6).required(),
  userType: Joi.string().valid("admin", "user").default("user"),
});
const userLoginValidator = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

module.exports = {
    userRegisterValidator,
    userLoginValidator
};
