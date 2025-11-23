"use strict";
const { serverResponseMessage } = require("../config/messages");
const { httpResponses } = require("../utils/http-responses");
const { httpStatusCodes } = require("../utils/http-status-codes");
const response = require("../utils/response");

const validation = (schema) => {
  return async (req, res, next) => {
    let reqData = { ...req.body };

    if (Object.keys(req.params).length) reqData = { ...reqData, ...req.params };
    if (Object.keys(req.query).length) reqData = { ...reqData, ...req.query };
    if (req.file) reqData = { ...reqData, image: req.file };

    const { error, value } = schema.validate(reqData, { convert: true });

    if (!error) {
      req.body = value;
      return next();
    }

    const message = error.details.map((i) => i.message).join(", ");
    const data = { error: message };

    return res.json(
      response.failure(
        httpStatusCodes.BAD_REQUEST,
        httpResponses.BAD_REQUEST,
        serverResponseMessage.UNABLE_TO_VERIFY_REQUEST_DATA,
        data
      )
    );
  };
};

module.exports = validation;
