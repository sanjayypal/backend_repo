const Joi = require("joi");

const createValidator = Joi.object({
    title: Joi.string().required(),
    subTitle: Joi.string().required(),
});

module.exports = {
    createValidator,
};
