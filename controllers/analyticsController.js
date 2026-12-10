const inventoryModel = require("../models/inventoryModel");
const mongoose = require("mongoose");

const BLOOD_GROUPS = ["O+", "O-", "AB+", "AB-", "A+", "A-", "B+", "B-"];

// GET BLOOD DATA IN DETERMINISTIC ORDER VIA SINGLE AGGREGATION
const bloodGroupDetailsController = async (req, res) => {
  try {
    const organization = new mongoose.Types.ObjectId(req.userId);
    const aggregated = await inventoryModel.aggregate([
      { $match: { organization } },
      {
        $group: {
          _id: {
            bloodGroup: "$bloodGroup",
            inventoryType: "$inventoryType",
          },
          total: { $sum: "$quantity" },
        },
      },
    ]);

    const totalsMap = {};
    for (const entry of aggregated) {
      const { bloodGroup, inventoryType } = entry._id;
      if (!totalsMap[bloodGroup]) {
        totalsMap[bloodGroup] = { in: 0, out: 0 };
      }
      totalsMap[bloodGroup][inventoryType] = entry.total;
    }

    const bloodGroupData = BLOOD_GROUPS.map((bloodGroup) => {
      const totalIn = totalsMap[bloodGroup]?.in || 0;
      const totalOut = totalsMap[bloodGroup]?.out || 0;
      return {
        bloodGroup,
        totalIn,
        totalOut,
        availableBlood: totalIn - totalOut,
      };
    });

    return res.status(200).send({
      success: true,
      message: "Blood Group Data Fetched Successfully",
      bloodGroupData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error in Blood Group Data Analytics API",
    });
  }
};

module.exports = { bloodGroupDetailsController };
