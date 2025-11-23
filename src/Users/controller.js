const { serverResponseMessage } = require("../../config/messages");
const { httpResponses } = require("../../utils/http-responses");
const { httpStatusCodes } = require("../../utils/http-status-codes");
const { success } = require("../../utils/response");
const { Create, UserExist, AdminExist, findUsersByAge } = require("./dbQuery");

exports.userRegisterController = async (req, res) => {

    const { email, userType } = req.body;

    if (userType == "admin") {
        const adminExist = await AdminExist();
        if (adminExist) {
            throw {
                code: httpStatusCodes.CONFLICT,
                status: httpResponses.RECORD_ALREADY_EXISTS,
                message: serverResponseMessage.RECORD_EXIST,
            };
        }
    }

    const userExist = await UserExist({ email });
    if (userExist) {
        throw {
            code: httpStatusCodes.CONFLICT,
            status: httpResponses.RECORD_ALREADY_EXISTS,
            message: serverResponseMessage.RECORD_EXIST,
        };
    }

    const response = await Create(req.body);

    return res.json(
        success(
            httpStatusCodes.SUCCESS,
            httpResponses.SUCCESS,
            serverResponseMessage.RECORD_CREATED,
            response
        )
    );
};
exports.userLoginController = async (req, res) => {

    const { email } = req.body;

    const user = await UserExist({ email });
    if (!user) {
        throw {
            code: httpStatusCodes.CONFLICT,
            status: httpResponses.RECORD_ALREADY_EXISTS,
            message: serverResponseMessage.RECORD_EXIST,
        };
    }

    return res.json(
        success(
            httpStatusCodes.SUCCESS,
            httpResponses.SUCCESS,
            serverResponseMessage.LOGIN_SUCCESS,
            user
        )
    );
};


exports.searchUserController = async (req, res) => {
    const { age } = req.params; 
    const users = await findUsersByAge(age);

    return res.json(    
        success(
            httpStatusCodes.SUCCESS,
            httpResponses.SUCCESS,
            serverResponseMessage.RECORD_FETCHED,   
            users
        )
    );
}   