const httpResponses = {
  SUCCESS: "Request completed successfully",
  CREATED: "Record created successfully",
  BAD_REQUEST: "Invalid request or missing required parameters",
  UNAUTHORIZED: "You are not authorized to access this resource",
  FORBIDDEN: "Access to this resource is forbidden",
  NOT_FOUND: "Requested resource not found",
  UNPROCESSABLE_ENTITY: "The server could not process the provided data",
  INTERNAL_SERVER_ERROR: "An unexpected error occurred on the server",
  ERROR: "Something went wrong. Please try again later",
  SESSION_EXPIRE: "Your session has expired. Please log in again",
  EMAIL_NOT_VERIFIED: "Please verify your email address to continue",
  DUPLICATE_FIELD_VALUE_ERROR: "Duplicate value detected for a unique field",
  RECORD_ALREADY_EXISTS: "Record with this value already exists",
  ACCOUNT_SUSPENDED: "Your account has been suspended. Contact support for assistance",
};

module.exports = { httpResponses };
