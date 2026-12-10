const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const PUBLIC_ROLES = ["donor", "organization", "hospital"];

const sanitizeUser = (user) => {
  const obj = typeof user.toObject === "function" ? user.toObject() : { ...user };
  delete obj.password;
  return obj;
};

const registerController = async (req, res) => {
  try {
    const {
      role,
      name,
      organizationName,
      hospitalName,
      email,
      password,
      website,
      address,
      phone,
    } = req.body;

    if (!role || !PUBLIC_ROLES.includes(role)) {
      return res.status(403).send({
        success: false,
        message: "Invalid or restricted role selected",
      });
    }

    if (!email || !password || !address || !phone) {
      return res.status(400).send({
        success: false,
        message: "Email, password, address, and phone are required",
      });
    }

    if (String(password).length < 6) {
      return res.status(400).send({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    if (role === "donor" && !name?.trim()) {
      return res.status(400).send({
        success: false,
        message: "Name is required for donor registration",
      });
    }
    if (role === "organization" && !organizationName?.trim()) {
      return res.status(400).send({
        success: false,
        message: "Organization name is required",
      });
    }
    if (role === "hospital" && !hospitalName?.trim()) {
      return res.status(400).send({
        success: false,
        message: "Hospital name is required",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await userModel.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).send({
        success: false,
        message: "User already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new userModel({
      role,
      name: role === "donor" ? name?.trim() : undefined,
      organizationName:
        role === "organization" ? organizationName?.trim() : undefined,
      hospitalName: role === "hospital" ? hospitalName?.trim() : undefined,
      email: normalizedEmail,
      password: hashedPassword,
      website: website?.trim() || undefined,
      address: address.trim(),
      phone: phone.trim(),
    });

    await user.save();
    return res.status(201).send({
      success: true,
      message: "User Registered Successfully",
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.log(error);
    if (error.name === "ValidationError") {
      const firstError = Object.values(error.errors)[0]?.message;
      return res.status(400).send({
        success: false,
        message: firstError || "Validation failed",
      });
    }
    return res.status(500).send({
      success: false,
      message: "Error in register API",
    });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      return res.status(400).send({
        success: false,
        message: "Email, password, and role are required",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await userModel.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User Not Found",
      });
    }

    if (user.role !== role) {
      return res.status(401).send({
        success: false,
        message: "Role doesn't match",
      });
    }

    const comparePassword = await bcrypt.compare(password, user.password);
    if (!comparePassword) {
      return res.status(401).send({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    return res.status(200).send({
      success: true,
      message: "Login Successfully",
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Error In Login API",
    });
  }
};

const currentUserController = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).send({
      success: true,
      message: "User Fetched Successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Unable to get current user",
    });
  }
};

module.exports = { registerController, loginController, currentUserController };
