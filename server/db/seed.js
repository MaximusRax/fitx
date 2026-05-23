// server/seed.js
const mongoose = require("mongoose");
const Class = require("../models/Class.js");
require("dotenv").config();

const classes = [
  {
    title: "HIIT",
    category: "cardio",
    duration: "45 min",
    capacity: 20,
    time: "6:00 AM",
    instructor: "Mike Johnson",
    color: "#FF6B6B",
  },
  {
    title: "Yoga Flow",
    category: "mindfulness",
    duration: "60 min",
    capacity: 15,
    time: "7:00 AM",
    instructor: "Sarah Chen",
    color: "#4ECDC4",
  },
  {
    title: "Strength Training",
    category: "strength",
    duration: "50 min",
    capacity: 15,
    time: "9:00 AM",
    instructor: "Alex Rivera",
    color: "#FFD93D",
  },
  {
    title: "Meditation",
    category: "mindfulness",
    duration: "30 min",
    capacity: 25,
    time: "11:00 AM",
    instructor: "Luna Park",
    color: "#6C5CE7",
  },
  {
    title: "Boxing",
    category: "cardio",
    duration: "45 min",
    capacity: 12,
    time: "5:00 PM",
    instructor: "Chris Brown",
    color: "#FF8A5C",
  },
  {
    title: "Morning Stretch",
    category: "mindfulness",
    duration: "30 min",
    capacity: 20,
    time: "6:30 AM",
    instructor: "Emma Wilson",
    color: "#A8E6CF",
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/gym-website",
    );
    console.log("Connected to MongoDB");

    // Clear existing classes
    await Class.deleteMany({});
    console.log("Cleared existing classes");

    // Insert new classes
    const createdClasses = await Class.insertMany(classes);
    console.log(`Seeded ${createdClasses.length} classes`);

    await mongoose.connection.close();
    console.log("Database connection closed");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
