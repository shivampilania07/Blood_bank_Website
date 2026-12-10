const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");
const {
  getDonorListController,
  getHospitalListController,
  getOrgListController,
  deleteDonorController,
  deleteHospitalController,
  deleteOrgController,
} = require("../controllers/adminController");

const router = express.Router();

router.get("/donor-list", authMiddleware, adminMiddleware, getDonorListController);

router.get(
  "/hospital-list",
  authMiddleware,
  adminMiddleware,
  getHospitalListController,
);

router.get("/org-list", authMiddleware, adminMiddleware, getOrgListController);

router.delete(
  "/delete-donor/:id",
  authMiddleware,
  adminMiddleware,
  deleteDonorController,
);

router.delete(
  "/delete-hospital/:id",
  authMiddleware,
  adminMiddleware,
  deleteHospitalController,
);

router.delete(
  "/delete-org/:id",
  authMiddleware,
  adminMiddleware,
  deleteOrgController,
);

module.exports = router;
