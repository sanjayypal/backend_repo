"use strict";

const { serverResponseMessage } = require("../config/messages");
const { httpStatusCodes } = require("./http-status-codes");



exports.success = function (code, status, message, data) {
  const SucessResponse = {
    code: code,
    status: status,
    success : true,
    message: message,
    data: data,
  };
  return SucessResponse;
};

exports.failure = function (code, status, message, data) {
  const FailureResponse = {
    code: code,
    status: status,
    success : false,
    message: message,
    data: data,
  };
  return FailureResponse;
};

// exports.error = function (code = httpStatusCodes.INTERNAL_SERVER_ERROR, status, message = serverResponseMessage.INTERNAL_SERVER_ERROR, data) {
//   const ErrorResponse = {
//     code: code,
//     status: status,
//     success : false,
//     message: message,
//     data: data,
//   };
//   console.log("ErrorResponse", ErrorResponse);
//   return ErrorResponse;
// };
