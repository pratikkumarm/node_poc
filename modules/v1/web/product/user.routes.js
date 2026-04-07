// Dependencies
const express = require('express');
const userRoute = express.Router();
const userController = require('./user.controller')
const userMiddleware = require('./user.middleware')
const userValidator = require('./user.validate')
const winston = require('../../../../config/winston');
const utils = require('../../../../helper/utils');
const {
    PAGE422
} = require('../../../../constants/common');

//middleware start
// signup middleware start
const signupMiddleware = [
    userValidator.validateCreateUser(),
    (req, res, next) => {
        const errors = utils.myValidationResult(req);

        if (!errors.isEmpty()) {
            winston.error({"error":errors.array()[0],"functionName":"signupMiddleware"});
            return res.status(PAGE422.CODE).json({
                errors: errors.array()[0],
                status: 1

            });
        }
        return next();
    },
    userMiddleware.emailExists,
    userController.createAccount,
];
userRoute.post('/signup', signupMiddleware);
//signup middleware end

//login middleware start
const loginMiddleware = [
    userValidator.validateLogin(),
    (req, res, next) => {
        const errors = utils.myValidationResult(req);
        if (!errors.isEmpty()) {
            winston.error({"error":errors.array()[0],"functionName":"loginMiddleware"});
            return res.status(PAGE422.CODE).json({
                errors: errors.array()[0],
                status: 1

            });
        }
        return next();
    },
    userMiddleware.isMobileNumberExist,
    userController.login
];
userRoute.post('/login', loginMiddleware);
//login middleware end

module.exports = userRoute;


