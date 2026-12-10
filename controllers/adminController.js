const mongoose = require("mongoose");
const userModel = require("../models/userModel");
const inventoryModel = require("../models/inventoryModel");

const listUsersByRole = (role, responseKey, label) => async (req, res) => {
  try {
    const users = await userModel
      .find({ role })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      TotalCount: users.length,
      message: `${label} list Fetched Successfully`,
      [responseKey]: users,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: `Error in ${label} List API`,
    });
  }
};

const deleteUserByRole = (role, label) => async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).send({
        success: false,
        message: `Invalid ${label} ID`,
      });
    }

    const deletedUser = await userModel.findOneAndDelete({ _id: id, role });
    if (!deletedUser) {
      return res.status(404).send({
        success: false,
        message: `${label} not found`,
      });
    }

    if (role === "organization") {
      await inventoryModel.deleteMany({ organization: id });
    }

    return res.status(200).send({
      success: true,
      message: `Successfully deleted ${label} Data`,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: `Error while deleting ${label}`,
    });
  }
};

const getDonorListController = listUsersByRole("donor", "donorData", "Donor");
const getHospitalListController = listUsersByRole(
  "hospital",
  "hospitalData",
  "Hospital",
);
const getOrgListController = listUsersByRole(
  "organization",
  "orgData",
  "Organization",
);

const deleteDonorController = deleteUserByRole("donor", "Donor");
const deleteHospitalController = deleteUserByRole("hospital", "Hospital");
const deleteOrgController = deleteUserByRole("organization", "Organization");

module.exports = {
  getDonorListController,
  getHospitalListController,
  getOrgListController,
  deleteDonorController,
  deleteHospitalController,
  deleteOrgController,
};
