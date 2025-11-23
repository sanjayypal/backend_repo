const middleware = require("../../middleware/validation");
const { createValidator } = require("./validation");
const {
  CreateController,
} = require("./controller");
const { asyncHandler } = require("../../utils/asyncHandler");
const { verifyToken } = require("../../middleware/verifyToken");



module.exports = (app) => {
  app.post(
    "/banner",
    verifyToken,
    // hasRole("admin"),
    // (req, res, next) => {
    //   const uploadMiddleware = uploadBanner();
    //   uploadMiddleware(req, res, next);
    // },
    middleware(createValidator),
    asyncHandler(CreateController)
  );
};
