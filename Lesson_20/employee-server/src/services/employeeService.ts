import { employees } from "../data/employees.js";
import type { Employee, EmployeeFormData } from "../types/Employee.js";
import { AppError } from "../errors/AppError.js";
import type { Request, Response } from "express";



export function getEmployees(search: string = ""): Employee[] {
  const normalizedSearch = search.trim().toLowerCase();
  return employees.filter(emp => emp.name.toLowerCase().includes(normalizedSearch));
}

export function getEmployeeById(id: number): Employee | undefined {
  return employees.find(emp => emp.id === id);
}

let nextEmployeeId = Math.max(0, ...employees.map(emp => emp.id)) + 1;

export function createEmployee(data: EmployeeFormData): Employee {
  const employee: Employee = { ...data, id: nextEmployeeId++ };
  employees.push(employee);
  return employee;
}

export function updateEmployee(
  id: number,
  data: Partial<EmployeeFormData>
): Employee | undefined {
  const index = employees.findIndex(emp => emp.id === id);
  const existingEmployee = employees[index];
  if (!existingEmployee) {
    return undefined;
  }
  const updatedEmployee: Employee = {...existingEmployee,...data,id};
  employees[index] = updatedEmployee;
  return updatedEmployee;
}

export function deleteEmployee(id: number): boolean {
  const index = employees.findIndex(emp => emp.id === id);
  if (index === -1) {
    return false;
  }

  employees.splice(index, 1);
  return true;
}