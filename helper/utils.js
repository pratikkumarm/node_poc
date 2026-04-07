module.exports = {
	// Returns true for: undefined, null, empty string (after trim), empty array, empty object
	empty(value) {
		if (value === undefined || value === null) return true;
		if (typeof value === 'string') return value.trim().length === 0;
		if (Array.isArray(value)) return value.length === 0;
		if (typeof value === 'object') return Object.keys(value).length === 0;
		return false;
	},
	// ...add other shared helpers here if needed...
};
