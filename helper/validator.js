module.exports = {
  // Return a simple validation message. Type examples: "isRequired", "invalid"
  customMessage(type, field) {
    const fieldLabel = field || 'value';
    const messages = {
      isRequired: `${fieldLabel} is required`,
      invalid: `${fieldLabel} is invalid`,
    };
    return messages[type] || `${fieldLabel} ${type}`;
  },
  // ...add other validator helpers if needed...
};
