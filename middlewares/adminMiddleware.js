const { requireRole } = require("./roleMiddleware");

module.exports = requireRole("admin");
