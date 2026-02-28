require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dns = require("node:dns");

const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const authRoutes = require("./routes/authRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const RETRY_MS = 5000;
let isServerStarted = false;

const dnsServers = (process.env.DNS_SERVERS || "8.8.8.8,1.1.1.1")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

dns.setServers(dnsServers);
console.log(`Using DNS servers: ${dnsServers.join(", ")}`);

const connectMongoWithRetry = async () => {
  if (!MONGO_URI) {
    console.error("MONGO_URI is missing in .env");
    return;
  }

  try {
    await mongoose.connect(MONGO_URI); // ✅ just pass URI, no options needed
    console.log("MongoDB connected");

    if (!isServerStarted) {
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
      isServerStarted = true;
    }

  } catch (err) {
    console.error(`MongoDB connection error. Retrying in ${RETRY_MS / 1000}s...`, err.message);
    setTimeout(connectMongoWithRetry, RETRY_MS);
  }
};

// Health check route
app.get("/api/health", (req, res) => {
  const mongoState = mongoose.connection.readyState === 1 ? "connected" : "disconnected";
  res.status(200).json({
    status: "ok",
    mongo: mongoState,
  });
});

app.use(errorHandler);

// Start initial connection attempt
connectMongoWithRetry();