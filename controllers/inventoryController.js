const mongoose = require("mongoose");
const inventoryModel = require("../models/inventoryModel");
const userModel = require("../models/userModel");

const VALID_BLOOD_GROUPS = ["O+", "O-", "AB+", "AB-", "A+", "A-", "B+", "B-"];

const getAvailableBlood = async (organizationId, bloodGroup) => {
  const organization = new mongoose.Types.ObjectId(organizationId);
  const summary = await inventoryModel.aggregate([
    { $match: { organization, bloodGroup } },
    {
      $group: {
        _id: "$inventoryType",
        total: { $sum: "$quantity" },
      },
    },
  ]);

  let totalIn = 0;
  let totalOut = 0;
  for (const row of summary) {
    if (row._id === "in") totalIn = row.total;
    if (row._id === "out") totalOut = row.total;
  }
  return totalIn - totalOut;
};

// CREATE INVENTORY
const createInventoryController = async (req, res) => {
  try {
    const { email, inventoryType, bloodGroup, quantity } = req.body;

    if (!email || !inventoryType || !bloodGroup || quantity === undefined) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    if (!["in", "out"].includes(inventoryType)) {
      return res.status(400).send({
        success: false,
        message: "Invalid inventory type",
      });
    }

    if (!VALID_BLOOD_GROUPS.includes(bloodGroup)) {
      return res.status(400).send({
        success: false,
        message: "Invalid blood group",
      });
    }

    const parsedQuantity = Number(quantity);
    if (!Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      return res.status(400).send({
        success: false,
        message: "Quantity must be a positive number",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const targetUser = await userModel
      .findOne({ email: normalizedEmail })
      .select("-password");

    if (!targetUser) {
      return res.status(404).send({
        success: false,
        message: "User not found for the provided email",
      });
    }

    if (inventoryType === "in" && targetUser.role !== "donor") {
      return res.status(400).send({
        success: false,
        message: "IN record requires a Donor account email",
      });
    }

    if (inventoryType === "out" && targetUser.role !== "hospital") {
      return res.status(400).send({
        success: false,
        message: "OUT record requires a Hospital account email",
      });
    }

    if (inventoryType === "out") {
      const available = await getAvailableBlood(req.userId, bloodGroup);
      if (available < parsedQuantity) {
        return res.status(400).send({
          success: false,
          message: `Only ${available}ml of ${bloodGroup} is available`,
        });
      }
    }

    const inventory = new inventoryModel({
      inventoryType,
      bloodGroup,
      quantity: parsedQuantity,
      email: normalizedEmail,
      organization: req.userId,
      ...(inventoryType === "out"
        ? { hospital: targetUser._id }
        : { donor: targetUser._id }),
    });

    await inventory.save();

    // Guard against concurrent "out" requests overdrawing available blood stock
    if (inventoryType === "out") {
      const remaining = await getAvailableBlood(req.userId, bloodGroup);
      if (remaining < 0) {
        await inventoryModel.findByIdAndDelete(inventory._id);
        return res.status(409).send({
          success: false,
          message: `Insufficient ${bloodGroup} blood stock`,
        });
      }
    }

    return res.status(201).send({
      success: true,
      message: "New Blood Record Added",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In Create Inventory API",
    });
  }
};

// GET ALL BLOOD RECORDS (ORGANIZATION)
const getInventoryController = async (req, res) => {
  try {
    const inventory = await inventoryModel
      .find({ organization: req.userId })
      .populate("donor", "-password")
      .populate("hospital", "-password")
      .populate("organization", "-password")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      inventory,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In Get Inventory",
    });
  }
};

// GET HOSPITAL CONSUMER / DONOR DONATION RECORDS
const getInventoryHospitalController = async (req, res) => {
  try {
    const role = req.user?.role;
    const filters = req.body?.filters || {};
    const query = {};

    if (role === "hospital") {
      query.hospital = req.userId;
      query.inventoryType = "out";
    } else if (role === "donor") {
      query.donor = req.userId;
      query.inventoryType = "in";
    } else {
      return res.status(403).send({
        success: false,
        message: "Forbidden",
      });
    }

    if (filters.bloodGroup && VALID_BLOOD_GROUPS.includes(filters.bloodGroup)) {
      query.bloodGroup = filters.bloodGroup;
    }

    const inventory = await inventoryModel
      .find(query)
      .populate("donor", "-password")
      .populate("hospital", "-password")
      .populate("organization", "-password")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: "Records Fetched Successfully",
      inventory,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In Get Consumer Inventory",
    });
  }
};

// GET RECENT 3 BLOOD RECORDS (ORGANIZATION)
const getRecentInventoryController = async (req, res) => {
  try {
    const inventory = await inventoryModel
      .find({ organization: req.userId })
      .populate("donor", "-password")
      .populate("hospital", "-password")
      .sort({ createdAt: -1 })
      .limit(3);

    return res.status(200).send({
      success: true,
      message: "Recent Inventory Data",
      inventory,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Recent Inventory API",
    });
  }
};

// GET DONOR RECORDS FOR ORGANIZATION
const getDonorsController = async (req, res) => {
  try {
    const donorIds = await inventoryModel.distinct("donor", {
      organization: req.userId,
    });

    const donors = await userModel
      .find({ _id: { $in: donorIds } })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      donors,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Donor Records",
    });
  }
};

// GET HOSPITAL RECORDS FOR ORGANIZATION
const getHospitalController = async (req, res) => {
  try {
    const hospitalIds = await inventoryModel.distinct("hospital", {
      organization: req.userId,
    });

    const hospitals = await userModel
      .find({ _id: { $in: hospitalIds } })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: "Hospital Data Fetched Successfully",
      hospitals,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Hospital Records",
    });
  }
};

// GET ORG PROFILES FOR DONOR
const getOrganizationController = async (req, res) => {
  try {
    const orgIds = await inventoryModel.distinct("organization", {
      donor: req.userId,
    });
    const organizations = await userModel
      .find({ _id: { $in: orgIds }, role: "organization" })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: "Org Data Fetched Successfully",
      organizations,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Organization API",
    });
  }
};

// GET ORG PROFILES FOR HOSPITAL
const getOrganizationForHospitalController = async (req, res) => {
  try {
    const orgIds = await inventoryModel.distinct("organization", {
      hospital: req.userId,
    });
    const organizations = await userModel
      .find({ _id: { $in: orgIds }, role: "organization" })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: "Hospital Org Data Fetched Successfully",
      organizations,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Hospital Organization API",
    });
  }
};

module.exports = {
  createInventoryController,
  getInventoryController,
  getDonorsController,
  getHospitalController,
  getOrganizationController,
  getOrganizationForHospitalController,
  getInventoryHospitalController,
  getRecentInventoryController,
};
