const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

console.log("🚀 Starting server...");

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:4200",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
mongoose
  .connect("mongodb://localhost:27017/mauritania_internships", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/applications", require("./routes/applications"));

// Health check
app.get("/api/health", (req, res) => {
  console.log("Health check requested");
  res.json({
    status: "OK",
    message: "Mauritania Internship API is running",
    timestamp: new Date().toISOString(),
  });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📱 Test it at: http://localhost:${PORT}/api/health`);
});

console.log("✅ Server setup complete");
