const Employee = require("../models/Employee");
const Task = require("../models/Task");

const getDashboardStats = async (req, res) => {
  try {
    const totalEmployees = await Employee.count();

    const totalTasks = await Task.count();

    const pendingTasks = await Task.count({
      where: {
        status: "Pending",
      },
    });

    const inProgressTasks = await Task.count({
      where: {
        status: "In Progress",
      },
    });

    const completedTasks = await Task.count({
      where: {
        status: "Completed",
      },
    });

    res.status(200).json({
      success: true,
      data: {
        totalEmployees,
        totalTasks,
        pendingTasks,
        inProgressTasks,
        completedTasks,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};