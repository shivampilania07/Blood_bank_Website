const fs = require("fs");
const path = require("path");
const express = require("express");
const dotenv = require("dotenv");
require("colors");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
  : ["http://localhost:3000", "http://localhost:8080"];

app.use(express.json());
app.use(
  cors((req, callback) => {
    const origin = req.header("Origin");
    const host = req.header("Host");
    const isSameOrigin =
      origin &&
      host &&
      (origin === `https://${host}` || origin === `http://${host}`);

    if (!origin || isSameOrigin || allowedOrigins.includes(origin)) {
      return callback(null, { origin: true });
    }
    return callback(new Error("Not allowed by CORS"));
  }),
);
if (process.env.NODE_ENV !== "test") {
  app.use(morgan("dev"));
}

// Ensure MongoDB connection is ready before handling API requests (important on serverless)
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    return res.status(500).send({
      success: false,
      message: "Database connection failed",
    });
  }
});

// API routes
app.use("/api/v1/test", require("./routes/testRoutes"));
app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/inventory", require("./routes/inventoryRoutes"));
app.use("/api/v1/analytics", require("./routes/analyticsRoutes"));
app.use("/api/v1/admin", require("./routes/adminRoutes"));

// Return JSON 404 for unknown API endpoints instead of falling through to SPA HTML
app.use("/api", (req, res) => {
  res.status(404).send({
    success: false,
    message: "API endpoint not found",
  });
});

// Serve static client build when present (local production / self-hosted)
const clientBuildPath = path.join(__dirname, "client", "build");
if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));
  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(clientBuildPath, "index.html"));
  });
}

const PORT = process.env.PORT || 8080;

if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(
          `Node Server Running in ${process.env.DEV_MODE || "development"} Mode on PORT ${PORT}`
            .bgBlue.white,
        );
      });
    })
    .catch((err) => {
      console.error("Server failed to start:", err.message);
      process.exit(1);
    });
}

module.exports = app;
