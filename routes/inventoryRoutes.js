const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const { requireRole } = require("../middlewares/roleMiddleware");
const {
  createInventoryController,
  getInventoryController,
  getDonorsController,
  getHospitalController,
  getOrganizationController,
  getOrganizationForHospitalController,
  getInventoryHospitalController,
  getRecentInventoryController,
} = require("../controllers/inventoryController");

const router = express.Router();

// ADD INVENTORY || POST
router.post(
  "/create-inventory",
  authMiddleware,
  requireRole("organization"),
  createInventoryController,
);

// GET ALL BLOOD RECORDS (ORGANIZATION)
router.get(
  "/get-inventory",
  authMiddleware,
  requireRole("organization"),
  getInventoryController,
);

// GET RECENT BLOOD RECORDS (ORGANIZATION)
router.get(
  "/get-recent-inventory",
  authMiddleware,
  requireRole("organization"),
  getRecentInventoryController,
);

// GET HOSPITAL CONSUMER / DONOR DONATION RECORDS
router.post(
  "/get-inventory-hospital",
  authMiddleware,
  requireRole("hospital", "donor"),
  getInventoryHospitalController,
);

// GET ALL DONOR RECORDS (ORGANIZATION)
router.get(
  "/get-donors",
  authMiddleware,
  requireRole("organization"),
  getDonorsController,
);

// GET ALL HOSPITAL DETAILS (ORGANIZATION)
router.get(
  "/get-hospital",
  authMiddleware,
  requireRole("organization"),
  getHospitalController,
);

// GET ALL ORG DETAILS FOR DONOR
router.get(
  "/get-organization",
  authMiddleware,
  requireRole("donor"),
  getOrganizationController,
);

// GET ALL ORG DETAILS FOR HOSPITAL
router.get(
  "/get-organization-for-hospital",
  authMiddleware,
  requireRole("hospital"),
  getOrganizationForHospitalController,
);

module.exports = router;
