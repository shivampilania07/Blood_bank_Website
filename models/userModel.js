const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: [true, "role is required"],
      enum: ["admin", "organization", "donor", "hospital"],
    },
    name: {
      type: String,
      trim: true,
      required: function () {
        return this.role === "donor" || this.role === "admin";
      },
    },
    organizationName: {
      type: String,
      trim: true,
      required: function () {
        return this.role === "organization";
      },
    },
    hospitalName: {
      type: String,
      trim: true,
      required: function () {
        return this.role === "hospital";
      },
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    password: {
      type: String,
      required: [true, "password is required"],
      minlength: [6, "password must be at least 6 characters"],
    },
    website: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
      required: [true, "address is required"],
    },
    phone: {
      type: String,
      trim: true,
      required: [true, "phone is required"],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("users", userSchema);
