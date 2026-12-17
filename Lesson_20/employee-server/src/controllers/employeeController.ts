import type { Request, Response } from "express";
import { getEmployees, getEmployeeById, createEmployee, 
  updateEmployee, deleteEmployee} from "../services/employeeService.js";
import { AppError } from "../errors/AppError.js";
import type { EmployeeFormData } from "../types/Employee.js";

export function getEmployeesController(
  req: Request,
  res: Response
): void {
  const search = typeof req.query.search === "string" ? req.query.search : "";
  const employees = getEmployees(search);
  res.status(200).json(employees);
}

export function getEmployeeByIdController(
  req: Request,
  res: Response
): void {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
  throw new AppError("Invalid employee ID", 400);
}
  const employee = getEmployeeById(id);

if (!employee) {
  throw new AppError("Employee not found", 404);
}
 res.status(200).json(employee);
}

export function createEmployeeController(
  req: Request,
  res: Response
): void {
  const { name, role, department, isActive } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() ||
    typeof role !== "string" || !role.trim() ||
    typeof department !== "string" || !department.trim() ||
    typeof isActive !== "boolean") {
    throw new AppError("Invalid employee", 400);
  }
  const employee = createEmployee({ name, role, department, isActive });
  res.status(201).json(employee);
}

export function replaceEmployeeController(
  req: Request,
  res: Response
): void {

  const id = Number(req.params.id);
  const { name, role, department, isActive } = req.body ?? {};
  if (!Number.isInteger(id) || id <= 0) {
  throw new AppError("Invalid employee ID", 400);
}
  if (typeof name !== "string" || !name.trim() ||
    typeof role !== "string" || !role.trim() ||
    typeof department !== "string" || !department.trim() ||
    typeof isActive !== "boolean") {
    throw new AppError("Invalid employee", 400);
  }
  const updatedEmployee = updateEmployee(id, {
    name: name.trim(),
    role: role.trim(),
    department: department.trim(),
    isActive,
  });

  if (!updatedEmployee) {
    throw new AppError("Employee not found", 404);
  }

  res.status(200).json(updatedEmployee);
}

export function patchEmployeeController(
  req: Request,
  res: Response
): void {
  const id = Number(req.params.id);
  const { name, role, department, isActive } = req.body ?? {};

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid employee ID", 400);
  }

  const updates: Partial<EmployeeFormData> = {};
  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim()) {
      throw new AppError("Invalid employee name", 400);
    }
    updates.name = name.trim();
  }
  if (role !== undefined) {
    if (typeof role !== "string" || !role.trim()) {
      throw new AppError("Invalid employee role", 400);
    }
    updates.role = role.trim();
  }

  if (department !== undefined) {
    if (typeof department !== "string" || !department.trim()) {
      throw new AppError("Invalid employee department", 400);
    }
    updates.department = department.trim();
  }

  if (isActive !== undefined) {
    if (typeof isActive !== "boolean") {
      throw new AppError("Invalid employee isActive", 400);
    }
    updates.isActive = isActive;
  }

  if (Object.keys(updates).length === 0) {
    throw new AppError("No valid updates provided", 400);
  }

  const updatedEmployee = updateEmployee(id, updates);
  if (!updatedEmployee) {
    throw new AppError("Employee not found", 404);
  }

  res.status(200).json(updatedEmployee);
}

export function deleteEmployeeController(
  req: Request,
  res: Response
): void {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid employee ID", 400);
  }
  // TODO: Call deleteEmployee
  const isDeleted = deleteEmployee(id);
  // TODO: Handle employee not found
  if (!isDeleted) {
    throw new AppError("Employee not found", 404);
  }
  // TODO: Return 204 response
    res.status(204).end();
}