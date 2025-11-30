// server.js
// Main entry point of the application

const express = require("express");
const app = express();

const logger = require("./middleware/logger");
const userRoutes = require("./routes/userRoutes");

// Middleware to parse JSON request body
app.use(express.json());

// Custom logger middleware (logs each request)
app.use(logger);

// Use user routes
app.use("/", userRoutes);

// 404 handler for routes not found
app.use((req, res, next) => {
  res.status(404).json({
    error: "Route not found."
  });
});

// General error-handling middleware
app.use((err, req, res, next) => {
  console.error("Internal server error:", err.stack);

  res.status(500).json({
    error: "Internal Server Error."
  });
});

// Start server
const PORT = 3000; 
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
