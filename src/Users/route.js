const middleware = require("../../middleware/validation");
const { userRegisterValidator, userLoginValidator } = require("./validation");
const {
  userRegisterController,
  searchUserController,
  userLoginController,
} = require("./controller");
const { asyncHandler } = require("../../utils/asyncHandler");



module.exports = (app) => {
  app.post(
    "/user/register",
    middleware(userRegisterValidator),
    asyncHandler(userRegisterController)
  );

  app.post(
    "/user/login",
    middleware(userLoginValidator),
    asyncHandler(userLoginController)
  );

  app.get("/user/:age",
    asyncHandler(searchUserController)
  );
};
