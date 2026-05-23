// server/routes/membership.js
const express = require("express");
const router = express.Router();
const Membership = require("../models/Membership");

// GET /api/membership - Get all memberships
router.get("/", async (req, res) => {
  try {
    const memberships = await Membership.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: memberships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching memberships",
      error: error.message,
    });
  }
});

// POST /api/membership/subscribe - Create new membership
router.post("/subscribe", async (req, res) => {
  try {
    const { plan, userId, startDate, price, isAnnual } = req.body;

    // Calculate end date based on plan type
    const start = new Date(startDate || Date.now());
    const end = new Date(start);

    if (isAnnual) {
      end.setFullYear(end.getFullYear() + 1);
    } else {
      end.setMonth(end.getMonth() + 1);
    }

    const membership = new Membership({
      plan,
      userId,
      startDate: start,
      endDate: end,
      price,
      isAnnual: isAnnual || false,
      status: "active",
    });

    await membership.save();

    res.status(201).json({
      success: true,
      message: "Membership created successfully",
      data: membership,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating membership",
      error: error.message,
    });
  }
});

// GET /api/membership/:userId - Get user's membership
router.get("/:userId", async (req, res) => {
  try {
    const membership = await Membership.findOne({
      userId: req.params.userId,
      status: "active",
    });

    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "No active membership found",
      });
    }

    res.json({
      success: true,
      data: membership,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching membership",
      error: error.message,
    });
  }
});

// PUT /api/membership/cancel/:id - Cancel membership
router.put("/cancel/:id", async (req, res) => {
  try {
    const membership = await Membership.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true },
    );

    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Membership not found",
      });
    }

    res.json({
      success: true,
      message: "Membership cancelled successfully",
      data: membership,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error cancelling membership",
      error: error.message,
    });
  }
});

module.exports = router;
