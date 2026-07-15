const Task = require("../models/Task");
const Employee = require("../models/Employee");
const EmployeeTask = require("../models/EmployeeTask");

const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);

    res.status(201).json({
      success: true,
      message: "Task Created Successfully",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.findAll({
        include: [
            {
            model: Employee,
            as: "employees",
            through: {
                attributes: [],
            },
            },
        ],
        });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getTaskById = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id, {
      include: [
        {
          model: Employee,
          as: "employees",
          through: {
            attributes: [],
          },
        },
      ],
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task Not Found",
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task Not Found",
      });
    }

    await task.update(req.body);

    res.status(200).json({
      success: true,
      message: "Task Updated Successfully",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task Not Found",
      });
    }

    await task.destroy();

    res.status(200).json({
      success: true,
      message: "Task Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const assignTask = async (req, res) => {
  try {
    const { employeeIds } = req.body;

    const task = await Task.findByPk(req.params.taskId);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task Not Found",
      });
    }

    const employees = await Employee.findAll({
      where: {
        id: employeeIds,
      },
    });

    await task.setEmployees(employees);

    res.status(200).json({
      success: true,
      message: "Task Assigned Successfully",
      taskId: task.id,
      taskTitle: task.title,
      assignedEmployees: employees,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findByPk(req.params.taskId);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task Not Found",
      });
    }

    task.status = status;

    await task.save();

    res.status(200).json({
      success: true,
      message: "Task Status Updated",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const filterTasksByStatus = async (req, res) => {
  try {
    let { status } = req.query;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    status =
      status.charAt(0).toUpperCase() +
      status.slice(1).toLowerCase();

    const tasks = await Task.findAll({
      where: { status },
      include: Employee,
    });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const updateTaskProgress = async (req, res) => {
  try {
    const { progress } = req.body;

    const task = await Task.findByPk(req.params.taskId);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task Not Found",
      });
    }

    let status = task.status;

    if (progress === 0) {
      status = "Pending";
    } else if (progress > 0 && progress < 100) {
      status = "In Progress";
    } else if (progress === 100) {
      status = "Completed";
    }

    await task.update({
      progress,
      status,
    });

    res.status(200).json({
      success: true,
      message: "Task Progress Updated",
      task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getTaskAssignments = async (req, res) => {
  try {
    const assignments = await EmployeeTask.findAll({
      include: [
        {
          model: Employee,
          as: "employee",
          attributes: ["id", "employee_name"],
        },
        {
          model: Task,
          as: "task",
          attributes: [
            "id",
            "title",
            "description",
            "status",
            "progress",
            "due_date",
          ],
        },
      ],
    });

    res.status(200).json({
      success: true,
      totalAssignments: assignments.length,
      assignments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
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
};