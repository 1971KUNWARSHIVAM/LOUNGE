const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/campusLounge")
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Define schema and model
const RequestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  room: { type: String, required: true },
  service: { type: String, required: true },
  status: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const Request = mongoose.model("Request", RequestSchema);

// POST route to save a new request
app.post("/api/request", async (req, res) => {
  try {
    const { name, room, service, status } = req.body;

    if (!name || !room || !service || !status) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const request = new Request({ name, room, service, status });
    await request.save();
    res.status(200).json({ message: "Request saved successfully" });
  } catch (err) {
    console.error("Error saving request:", err);
    res.status(500).json({ error: "Failed to save request" });
  }
});

// GET route to fetch latest status for a service
app.get("/api/status", async (req, res) => {
  const { service } = req.query;

  if (!service) {
    return res.status(400).json({ error: "Service parameter is required" });
  }

  try {
    const latest = await Request.findOne({ service }).sort({ timestamp: -1 });
    res.status(200).json({ status: latest?.status || "Pending" });
  } catch (err) {
    console.error("Error fetching status:", err);
    res.status(500).json({ error: "Failed to fetch status" });
  }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});