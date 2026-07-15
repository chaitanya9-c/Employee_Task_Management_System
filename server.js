require("dotenv").config();

const express = require("express");
const cors = require("cors");

const sequelize = require("./config/database");
require("./models/associations");
console.log("Associations file imported");
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const taskRoutes = require("./routes/taskRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");


const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/protected", protectedRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/dashboard", dashboardRoutes);


// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Employee Management API Running Successfully",
  });
});

// Routes
app.use("/api/auth", authRoutes);

// Start Server
const startServer = async () => {
  try {
    console.log("Server Starting...");

    await sequelize.authenticate();
    console.log("Database Connected Successfully");

    await sequelize.sync({ force: true });
    console.log("Database Synced Successfully");

    app.listen(PORT, () => {
      console.log(`Server Running On Port ${PORT}`);
    });
  } catch (error) {
    console.error("Server Startup Error:", error);
  }
};

startServer();