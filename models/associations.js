const Employee = require("./Employee");
const Task = require("./Task");
const EmployeeTask = require("./EmployeeTask");

Employee.belongsToMany(Task, {
  through: EmployeeTask,
  foreignKey: "employeeId",
  as: "tasks",
});

Task.belongsToMany(Employee, {
  through: EmployeeTask,
  foreignKey: "taskId",
  as: "employees",
});

// Add these
EmployeeTask.belongsTo(Employee, {
  foreignKey: "employeeId",
  as: "employee",
});

EmployeeTask.belongsTo(Task, {
  foreignKey: "taskId",
  as: "task",
});

module.exports = {
  Employee,
  Task,
  EmployeeTask,
};