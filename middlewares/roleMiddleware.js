const userModel = require("../models/userModel");

/**
 * Authorize requests for one or more user roles using the latest role stored in MongoDB.
 */
const requireRole = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      const user = await userModel.findById(req.userId).select("-password");
      if (!user) {
        return res.status(401).send({
          success: false,
          message: "Auth Failed: user not found",
        });
      }

      if (!allowedRoles.includes(user.role)) {
        return res.status(403).send({
          success: false,
          message: "Forbidden: insufficient permissions",
        });
      }

      req.user = user;
      req.role = user.role;
      next();
    } catch (error) {
      console.log(error);
      return res.status(500).send({
        success: false,
        message: "Authorization check failed",
      });
    }
  };
};

module.exports = { requireRole };
