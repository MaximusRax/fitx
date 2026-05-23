// server/models/Membership.js
const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema({
  plan: {
    type: String,
    required: true,
    enum: ["Basic", "Pro", "Elite"],
  },
  userId: {
    type: String,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
    default: Date.now,
  },
  endDate: {
    type: Date,
  },
  status: {
    type: String,
    enum: ["active", "inactive", "cancelled"],
    default: "active",
  },
  price: {
    type: Number,
    required: true,
  },
  isAnnual: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Membership", membershipSchema);
