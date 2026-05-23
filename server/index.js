// server/index.js (or server.js)
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection - Remove deprecated options
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/gym-website")
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.log("MongoDB connection error:", err));

// Routes
app.use("/api/contact", require("./routes/contact"));
app.use("/api/membership", require("./routes/membership"));
app.use("/api/classes", require("./routes/classes"));

// Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Server is running!" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
