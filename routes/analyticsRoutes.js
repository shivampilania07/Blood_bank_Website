const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const { requireRole } = require("../middlewares/roleMiddleware");
const {
  bloodGroupDetailsController,
} = require("../controllers/analyticsController");

const router = express.Router();

// GET BLOOD DATA (ORGANIZATION)
router.get(
  "/bloodGroups-data",
  authMiddleware,
  requireRole("organization"),
  bloodGroupDetailsController,
);

module.exports = router;
