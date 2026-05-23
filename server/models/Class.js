// server/models/Class.js
const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["cardio", "strength", "mindfulness"],
  },
  duration: {
    type: String,
    required: true,
  },
  capacity: {
    type: Number,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  instructor: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    default: "#FF6B6B",
  },
  bookedUsers: [
    {
      type: String,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Class", classSchema);
