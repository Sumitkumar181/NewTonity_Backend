const { validationResult } = require("express-validator");
const userModel = require("../model/userModel");
const { SERVER_ERROR, BAD_REQUEST, SUCCESS } = require("../utils/helpers");
const sendUserEmail = require("../utils/sendEmail");

exports.createUser = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return BAD_REQUEST(res, "Validation failed", { errors: errors.array() });
    }

    const { firstName, lastName, email, number, company, address } = req.body;

    let user = await userModel.findOne({ email });

    if (!user) {
      user = new userModel({
        firstName,
        lastName,
        email,
        number,
        company,
        address,
      });
      await user.save();
    }

    await sendUserEmail(user)

    return SUCCESS(res, "Success", user);
  } catch (error) {
    console.log(error);
    return SERVER_ERROR(res, error.message);
  }
};
