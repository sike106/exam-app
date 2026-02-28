const formatResponse = (success, data, message = '') => ({ success, data, message, timestamp: Date.now() });

module.exports = { formatResponse };
