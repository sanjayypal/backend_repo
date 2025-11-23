const { serverResponseMessage } = require("../../config/messages");
const { httpResponses } = require("../../utils/http-responses");
const { httpStatusCodes } = require("../../utils/http-status-codes");
const { success } = require("../../utils/response");
const { Create, RecordExist } = require("./dbQuery");

exports.CreateController = async (req, res) => {


    const { title } = req.body;
    const recordExist = await RecordExist({ title });
    if (recordExist) {
        throw {
            code: httpStatusCodes.CONFLICT,
            status:httpResponses.RECORD_ALREADY_EXISTS,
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
