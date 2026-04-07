const express = require('express');

const route = express.Router();

// Ensure global.models and global.utils exist so downstream destructuring won't throw.
if (!global.models) {
	try {
		// Try to load project models if present
		global.models = require('./models');
	} catch (err) {
		// Fallback to an empty object to avoid runtime TypeError in modules that destructure global.models
		global.models = {};
	}
}

if (!global.utils) {
	try {
		// Try to load project utils if present
		global.utils = require('./utils');
	} catch (err) {
		// Fallback to an empty object
		global.utils = {};
	}
}

// Mount module routers. Keep existing modules mount for any other modules.
route.use('/', require('./modules'));

// Explicitly mount user routes so signup/login are reachable.
// These user routes live in: modules/v1/web/product/user.routes.js
// After this change the signup/login endpoints will be:
// POST /v1/product/user/signup
// POST /v1/product/user/login
route.use('/v1/product/user', require('./modules/v1/web/product/user.routes'));

module.exports = route;
