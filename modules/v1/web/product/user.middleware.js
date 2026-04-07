const utils = require('../../../../helper/utils');
const { ERROR400 } = require('../../../../constants/common');
const userService = require('./user.service');
const userMiddleware = {};

// Check email is exists
userMiddleware.emailExists = async (req, res, next) => {
  let {
    email,
  } = req.body;
  if (!email) {
    email = req.body.user.email
  }

  const user = await userService.getUserByEmail(email);

  if (!utils.empty(user)) {
    return res.status(ERROR400)
      .json({
        errors: {
          message: req.t('USER_EMAIL_EXISTS'),
          "body": "body",
          "params": "email"
        },
        status: 1,
      });
  }
  next();
};


//is social user exist end
//check user not exists
userMiddleware.emailDoesNotExists = async (req, res, next) => {
  let { email } = req.body;
  const user = await userService.getUserByEmail(email);
  if (utils.empty(user)) {
    return res.status(ERROR400)
      .json({
        errors: { message: req.t("USER_DOES_NOT_EXISTS") },
        status: 1,
      });
  }
  next();
}

//check user by mobile number
userMiddleware.isMobileNumberExist = async (req, res, next) => {
  let { mobileNumber } = req.body;
  const user = await userService.getUserByNumber(mobileNumber);
  if (utils.empty(user)) {
    return res.status(ERROR400)
      .json({
        errors: {
          message: req.t("USER_DOES_NOT_EXISTS"),
          "body": "body",
          "params": "mobileNumber"
        },
        status: 1,
      });
  }
  next();
}

//check token exists
userMiddleware.isUserExists = async (req, res, next) => {
  let { id } = req.body;
  if (!utils.empty(id)) {
    const user = await userService.getUserById(id);
    if (utils.empty(user)) {
      return res.status(ERROR400)
        .json({
          errors: {
            message: req.t("USER_DOES_NOT_EXISTS"),
            "body": "body",
            "params": "id"
          },
          status: 1,
        });
    }
  } else {
    return res.status(ERROR400).json({
      errors: {
        message: req.t("ENTER_VALID_TOKEN"),
        "body": "body",
        "params": "token"
      },
      status: 1,
    });
  }
  next();
}



module.exports = userMiddleware;