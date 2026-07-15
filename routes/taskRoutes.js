const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  assignTask,
  updateTaskStatus,
  filterTasksByStatus,
  updateTaskProgress,
  getTaskAssignments,
} = require("../controllers/taskController");

// Create Task
router.post(
  "/",
  verifyToken,
  authorizeRoles("Admin"),
  createTask
);

// Get All Tasks
router.get(
  "/",
  verifyToken,
  getAllTasks
);

// Filter Tasks By Status
router.get(
  "/filter",
  verifyToken,
  filterTasksByStatus
);

// Get All Task Assignments
router.get(
  "/assignments",
  verifyToken,
  getTaskAssignments
);

// Assign Task To Employee(s)
router.put(
  "/assign/:taskId",
  verifyToken,
  authorizeRoles("Admin"),
  assignTask
);

// Update Task Status
router.put(
  "/status/:taskId",
  verifyToken,
  updateTaskStatus
);

// Update Task Progress
router.put(
  "/progress/:taskId",
  verifyToken,
  updateTaskProgress
);

// Get Task By ID
router.get(
  "/:id",
  verifyToken,
  getTaskById
);

// Update Task
router.put(
  "/:id",
  verifyToken,
  authorizeRoles("Admin"),
  updateTask
);

// Delete Task
router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("Admin"),
  deleteTask
);

module.exports = router;