const {
  check, body
} = require('express-validator');
const validator = require('../../../../helper/validator')
const userValidator = {};

userValidator.validateCreateUser = () => {
  return [
    body('name', validator.customMessage("isRequired", "first name")).exists().notEmpty().isString(),
    body('email', validator.customMessage("isRequired", "email")).exists().notEmpty().isString(),
    body('email', validator.customMessage("invalid", "email")).isEmail(),
    body('password', validator.customMessage("isRequired", "password")).notEmpty().isString(),
    body('device', validator.customMessage("isRequired", "device")).exists().notEmpty().isString(),
    body('mobileNumber', validator.customMessage("isRequired", "mobileNumber")).exists().notEmpty(),
    // body('deviceToken', validator.customMessage("isRequired", "deviceToken")).exists().notEmpty()
  ]
}
//login validators
userValidator.validateLogin = () => {
  return [
    body('mobileNumber', validator.customMessage("isRequired", "mobileNumber")).exists().notEmpty(),
    body('password', validator.customMessage("isRequired", "password")).exists().notEmpty().isString(),
    // body('deviceToken', validator.customMessage("isRequired", "deviceToken")).exists().notEmpty()
  ]
}

module.exports = userValidator;
