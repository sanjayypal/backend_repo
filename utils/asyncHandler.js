const { serverResponseMessage } = require("../config/messages");
const { httpResponses } = require("./http-responses");
const { httpStatusCodes } = require("./http-status-codes");



exports.asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => {

      const resStatusCode =
        err.code && err.code >= 400 && err.code <= 599
          ? err.code
          : httpStatusCodes.ERROR;

      return res.status(httpStatusCodes.SUCCESS).json({
        code: resStatusCode,
        status: err.status || httpResponses.ERROR,
        success: false,
        message: err.message || serverResponseMessage.INTERNAL_SERVER_ERROR,
      });
    });
  };
};
