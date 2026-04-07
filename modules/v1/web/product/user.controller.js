const { utils, models: { users: usersModel } } = global;
const userService = require('./user.service');
const { SERVERERROR, SUCCESSCODE, UNAUTHORISED, ERROR400, PAGE422, NOTFOUND } = require('../../../../constants/common');
const { STATUS, DEVICE } = require('../../../../constants/model');
const productController = {};



// Create user account (signup)
productController.createAccount = async (req, res) => {
  try {
    const data = req.body;
    const created = await userService.createUser(data);
    return res.status(SUCCESSCODE.STANDARD).json({
      status: 0,
      data: created,
      message: req.t && req.t('SIGNUP_SUCCESS') ? req.t('SIGNUP_SUCCESS') : 'Signup successful'
    });
  } catch (err) {
    console.error(err);
    return res.status(SERVERERROR.CODE).json({ errors: { message: 'DB_ERROR' }, status: 1 });
  }
};

// Login user (by mobileNumber + password)
productController.login = async (req, res) => {
  try {
    const { mobileNumber, password } = req.body;
    const user = await userService.getUserByNumber(mobileNumber);
    if (!user) {
      return res.status(UNAUTHORISED.CODE).json({ errors: { message: req.t && req.t('USER_DOES_NOT_EXISTS') ? req.t('USER_DOES_NOT_EXISTS') : 'User does not exist' }, status: 1 });
    }

    // Note: project does not show password hashing; perform plain check if field exists
    if (user.password && password && user.password === password) {
      return res.status(SUCCESSCODE.STANDARD).json({ status: 0, data: user, message: req.t && req.t('LOGIN_SUCCESSFULLY') ? req.t('LOGIN_SUCCESSFULLY') : 'Logged in successfully' });
    }

    return res.status(UNAUTHORISED.CODE).json({ errors: { message: req.t && req.t('INVALID_CREDENTIALS') ? req.t('INVALID_CREDENTIALS') : 'Invalid credentials' }, status: 1 });
  } catch (err) {
    console.error(err);
    return res.status(SERVERERROR.CODE).json({ errors: { message: 'DB_ERROR' }, status: 1 });
  }
};

module.exports = productController;