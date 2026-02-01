const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection (SAFE VERSION)
async function connectDB() {
  try {
    await mongoose.connect(
      "mongodb+srv://2021ci34f_db_user:8lyye54qO5nOGe5w@cluster0.mongodb.net/brightspace"
    );
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}

connectDB();

// Schema
const RequestSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  service: String,
  message: String,
});

// Model
const Request = mongoose.model("Request", RequestSchema);

// Route
app.post("/request-service", async (req, res) => {
  try {
    const request = new Request(req.body);
    await request.save();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
