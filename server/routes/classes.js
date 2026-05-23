// server/routes/classes.js
const express = require("express");
const router = express.Router();
const Class = require("../models/Class");

// GET /api/classes - Get all classes with optional category filter
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    let query = {};

    if (category && category !== "all") {
      query.category = category;
    }

    const classes = await Class.find(query).sort({ time: 1 });
    res.json({
      success: true,
      data: classes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching classes",
      error: error.message,
    });
  }
});

// GET /api/classes/:id - Get single class
router.get("/:id", async (req, res) => {
  try {
    const classItem = await Class.findById(req.params.id);

    if (!classItem) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    res.json({
      success: true,
      data: classItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching class",
      error: error.message,
    });
  }
});

// POST /api/classes/book - Book a class
router.post("/book", async (req, res) => {
  try {
    const { classId, userId } = req.body;

    const classItem = await Class.findById(classId);

    if (!classItem) {
      return res.status(404).json({
        success: false,
        message: "Class not found",
      });
    }

    // Check if class is full
    if (classItem.bookedUsers.length >= classItem.capacity) {
      return res.status(400).json({
        success: false,
        message: "Class is full",
      });
    }

    // Check if user already booked
    if (classItem.bookedUsers.includes(userId)) {
      return res.status(400).json({
        success: false,
        message: "User already booked this class",
      });
    }

    // Add user to booked users
    classItem.bookedUsers.push(userId);
    await classItem.save();

    res.json({
      success: true,
      message: "Class booked successfully",
      data: classItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error booking class",
      error: error.message,
    });
  }
});

// POST /api/classes - Create new class (for seeding)
router.post("/", async (req, res) => {
  try {
    const classData = req.body;
    const newClass = new Class(classData);
    await newClass.save();

    res.status(201).json({
      success: true,
      message: "Class created successfully",
      data: newClass,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating class",
      error: error.message,
    });
  }
});

module.exports = router;
